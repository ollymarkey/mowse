use serde::Deserialize;
use swc_core::{
    common::{Span, DUMMY_SP},
    common::plugin::metadata::TransformPluginMetadataContextKind,
    ecma::{
        ast::*,
        visit::{VisitMut, VisitMutWith},
    },
    plugin::{
        plugin_transform,
        proxies::TransformPluginProgramMetadata,
    },
};

/// Configuration options for the Mowse SWC plugin
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Config {
    /// Use absolute file paths (default: true)
    #[serde(default = "default_true")]
    pub absolute_paths: bool,
}

fn default_true() -> bool {
    true
}

/// Visitor that injects source location attributes into JSX elements
struct MowseVisitor {
    /// The source filename
    filename: String,
    /// Source mapper for converting spans to line/column
    source_map: swc_core::common::sync::Lrc<swc_core::common::SourceMap>,
}

impl MowseVisitor {
    fn new(filename: String, source_map: swc_core::common::sync::Lrc<swc_core::common::SourceMap>) -> Self {
        Self { filename, source_map }
    }

    /// Create a JSX attribute with the given name and value
    fn create_attr(&self, name: &str, value: &str) -> JSXAttrOrSpread {
        JSXAttrOrSpread::JSXAttr(JSXAttr {
            span: DUMMY_SP,
            name: JSXAttrName::Ident(IdentName::new(name.into(), DUMMY_SP)),
            value: Some(JSXAttrValue::Str(Str {
                span: DUMMY_SP,
                value: value.into(),
                raw: None,
            })),
        })
    }

    /// Check if element already has mowse attributes
    fn has_mowse_attr(&self, attrs: &[JSXAttrOrSpread]) -> bool {
        attrs.iter().any(|attr| {
            if let JSXAttrOrSpread::JSXAttr(jsx_attr) = attr {
                if let JSXAttrName::Ident(ident) = &jsx_attr.name {
                    return ident.sym.starts_with("data-mowse-");
                }
            }
            false
        })
    }

    /// Check if this is a Fragment element
    fn is_fragment(&self, opening: &JSXOpeningElement) -> bool {
        match &opening.name {
            JSXElementName::Ident(ident) => {
                ident.sym.as_ref() == "Fragment"
            }
            JSXElementName::JSXMemberExpr(member) => {
                if let JSXObject::Ident(obj) = &member.obj {
                    obj.sym.as_ref() == "React" && member.prop.sym.as_ref() == "Fragment"
                } else {
                    false
                }
            }
            _ => false,
        }
    }

    /// Get line and column from a span
    fn get_location(&self, span: Span) -> Option<(u32, u32)> {
        if span.is_dummy() {
            return None;
        }

        let loc = self.source_map.lookup_char_pos(span.lo);
        // SWC uses 0-indexed columns, we want 1-indexed for consistency with Babel
        Some((loc.line as u32, loc.col_display as u32))
    }
}

impl VisitMut for MowseVisitor {
    fn visit_mut_jsx_opening_element(&mut self, node: &mut JSXOpeningElement) {
        // First, visit children
        node.visit_mut_children_with(self);

        // Skip if already has mowse attributes
        if self.has_mowse_attr(&node.attrs) {
            return;
        }

        // Skip fragments
        if self.is_fragment(node) {
            return;
        }

        // Get source location
        if let Some((line, column)) = self.get_location(node.span) {
            // Add data-mowse-file attribute
            node.attrs.push(self.create_attr("data-mowse-file", &self.filename));

            // Add data-mowse-line attribute
            node.attrs.push(self.create_attr("data-mowse-line", &line.to_string()));

            // Add data-mowse-column attribute
            node.attrs.push(self.create_attr("data-mowse-column", &column.to_string()));
        }
    }
}

/// Plugin entry point
#[plugin_transform]
pub fn process_transform(
    mut program: Program,
    metadata: TransformPluginProgramMetadata,
) -> Program {
    // Get the filename from metadata
    let filename = metadata
        .get_context(&TransformPluginMetadataContextKind::Filename)
        .unwrap_or_else(|| "unknown".to_string());

    // Normalize path separators for cross-platform consistency
    let filename = filename.replace('\\', "/");

    // Create source map from metadata
    let source_map = std::sync::Arc::new(swc_core::common::SourceMap::default());

    // Create visitor and transform
    let mut visitor = MowseVisitor::new(filename, source_map);
    program.visit_mut_with(&mut visitor);

    program
}
