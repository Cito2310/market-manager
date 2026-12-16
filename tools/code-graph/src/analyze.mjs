// No verificado por humano
import ts from "typescript";

const has = (node, kind) => ts.getModifiers?.(node)?.some((modifier) => modifier.kind === kind) ?? false;

const calleeName = (expression) => {
    if (!expression || !ts.isCallExpression(expression)) return "";
    const callee = expression.expression;
    if (ts.isIdentifier(callee)) return callee.text;
    if (ts.isPropertyAccessExpression(callee)) return callee.name.text;
    return "";
};

const valueKind = (name, initializer, isTsx) => {
    const call = calleeName(initializer);
    if (call === "createSlice") return "slice";
    if (call === "createApi" || call === "injectEndpoints") return "api";
    if (/Schema$/.test(name)) return "schema";
    if (/^use[A-Z]/.test(name)) return "hook";
    const isFunction = initializer && (ts.isArrowFunction(initializer) || ts.isFunctionExpression(initializer));
    const wrapped = call === "forwardRef" || call === "memo";
    if (/^[A-Z]/.test(name) && isTsx && (isFunction || wrapped)) return "component";
    if (isFunction) return /^select[A-Z]/.test(name) ? "selector" : "function";
    if (/^[A-Z][A-Z0-9_]+$/.test(name)) return "constant";
    return "value";
};

const bindingKind = (name) => {
    if (/^use[A-Z]/.test(name)) return "hook";
    if (/^select[A-Z]/.test(name)) return "selector";
    return "action";
};

const exportsOf = (statement, isTsx) => {
    if (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement))
        return has(statement, ts.SyntaxKind.ExportKeyword) ? [{ name: statement.name.text, kind: "type" }] : [];
    if (ts.isFunctionDeclaration(statement) && has(statement, ts.SyntaxKind.ExportKeyword))
        return [{ name: statement.name?.text ?? "default", kind: "function" }];
    if (ts.isExportAssignment(statement)) return [{ name: "default", kind: "value" }];
    if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause))
        return statement.exportClause.elements.map((element) => ({
            name: element.name.text,
            kind: statement.isTypeOnly || element.isTypeOnly ? "type" : "re-export"
        }));
    if (!ts.isVariableStatement(statement) || !has(statement, ts.SyntaxKind.ExportKeyword)) return [];
    return statement.declarationList.declarations.flatMap((declaration) => {
        if (ts.isIdentifier(declaration.name))
            return [
                { name: declaration.name.text, kind: valueKind(declaration.name.text, declaration.initializer, isTsx) }
            ];
        if (ts.isObjectBindingPattern(declaration.name))
            return declaration.name.elements.map((element) => ({
                name: element.name.getText(),
                kind: bindingKind(element.name.getText())
            }));
        return [];
    });
};

const importNames = (clause) => {
    if (!clause) return [];
    const names = clause.name ? [clause.name.text] : [];
    const bindings = clause.namedBindings;
    if (bindings && ts.isNamedImports(bindings))
        names.push(...bindings.elements.map((element) => (element.propertyName ?? element.name).text));
    if (bindings && ts.isNamespaceImport(bindings)) names.push(`* as ${bindings.name.text}`);
    return names;
};

const importsOf = (statement) => {
    if (ts.isImportDeclaration(statement))
        return [
            {
                spec: statement.moduleSpecifier.text,
                names: importNames(statement.importClause),
                typeOnly: Boolean(statement.importClause?.isTypeOnly)
            }
        ];
    if (ts.isExportDeclaration(statement) && statement.moduleSpecifier)
        return [{ spec: statement.moduleSpecifier.text, names: [], typeOnly: statement.isTypeOnly }];
    return [];
};

export const analyze = (id, text) => {
    const isTsx = id.endsWith(".tsx");
    const source = ts.createSourceFile(
        id,
        text,
        ts.ScriptTarget.Latest,
        true,
        isTsx ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
    return {
        lines: text.split("\n").length,
        exports: source.statements.flatMap((statement) => exportsOf(statement, isTsx)),
        imports: source.statements.flatMap(importsOf)
    };
};
