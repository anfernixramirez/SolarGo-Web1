const catalog = document.querySelector("#catalog-data");
const source = document.querySelector("#catalog-source");

async function readXml(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Error HTTP ${response.status} al leer ${path}`);
  const text = await response.text();
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error(`XML inválido en ${path}`);
  return text;
}

async function refreshCatalog() {
  try {
    const [xml, stylesheet] = await Promise.all([
      readXml("datos.xml"),
      readXml("catalogo.xsl"),
    ]);
    const parser = new XsltProcessor.XmlParser();
    const processor = new XsltProcessor.Xslt();
    const output = await processor.xsltProcess(parser.xmlParse(xml), parser.xmlParse(stylesheet));
    const table = document.createElement("template");
    table.innerHTML = output;

    if (!table.content.querySelector("tbody tr")) throw new Error("El catálogo quedó vacío.");
    catalog.replaceChildren(table.content);
    source.textContent = "Catálogo actualizado en el navegador desde el XML.";
  } catch (error) {
    console.warn("Se conserva el catálogo generado durante la preparación del sitio.", error);
  }
}

refreshCatalog();
