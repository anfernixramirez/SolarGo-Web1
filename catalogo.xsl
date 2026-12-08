<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/catalogo">
    <div class="table-wrap" tabindex="0" role="region" aria-label="Tabla de productos con desplazamiento horizontal">
      <table>
        <caption>Equipos SolarGo · <xsl:value-of select="count(producto)"/> productos · precios en pesos dominicanos</caption>
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col">Categoría</th>
            <th scope="col">Especificación</th>
            <th scope="col">Uso sugerido</th>
            <th scope="col">Precio</th>
          </tr>
        </thead>
        <tbody>
          <xsl:for-each select="producto">
            <tr>
              <th scope="row"><xsl:value-of select="nombre"/><small><xsl:value-of select="@id"/></small></th>
              <td><span class="category"><xsl:value-of select="@categoria"/></span></td>
              <td><xsl:value-of select="especificacion"/></td>
              <td><xsl:value-of select="uso"/></td>
              <td class="price">RD$ <xsl:value-of select="format-number(number(precio), '#,##0')"/></td>
            </tr>
          </xsl:for-each>
        </tbody>
      </table>
    </div>
  </xsl:template>
</xsl:stylesheet>
