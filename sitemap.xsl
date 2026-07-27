<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
    xmlns:html="http://www.w3.org/TR/REC-html40"
    xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap | Turtles Web</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #ffffff; color: #111; margin: 0; padding: 40px 20px; }
          .container { max-width: 1000px; margin: 0 auto; }
          h1 { font-size: 32px; font-weight: 700; margin-bottom: 8px; letter-spacing: -1px; }
          p { color: #666; font-size: 15px; margin-bottom: 32px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
          th { text-align: left; padding: 12px 16px; background: #f5f5f5; border-bottom: 2px solid #eaeaea; font-weight: 600; color: #333; }
          td { padding: 12px 16px; border-bottom: 1px solid #eaeaea; word-break: break-all; }
          tr:hover td { background: #fafafa; }
          a { color: #111; text-decoration: underline; }
          .badge { display: inline-block; padding: 4px 10px; background: #f0f0f0; border-radius: 50px; font-size: 11px; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Turtles Web XML Sitemap</h1>
          <p>This is a human-readable visual rendering of the XML Sitemap for <a href="https://turtlesweb.com">Turtles Web</a>.</p>
          
          <xsl:if test="sitemap:sitemapindex">
            <table>
              <thead>
                <tr>
                  <th>Sitemap URL</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>

          <xsl:if test="sitemap:urlset">
            <table>
              <thead>
                <tr>
                  <th>URL</th>
                  <th>Last Modified</th>
                  <th>Change Frequency</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                    <td><span class="badge"><xsl:value-of select="sitemap:changefreq"/></span></td>
                    <td><xsl:value-of select="sitemap:priority"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
