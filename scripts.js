// Exercise 1: Parse embedded XML data
function parseData() {
    const quotes = document.getElementsByTagName('quotes');
    let output = '';
    
    for (let i = 0; i < quotes.length; i++) {
        const quote = quotes[i].getElementsByTagName('quote')[0].textContent;
        const author = quotes[i].getElementsByTagName('author')[0].textContent;
        output += `Quote: ${quote}\nAuthor: ${author}\n\n`;
    }
    
    alert(output);
}

// Exercise 2: Load XML file via AJAX
function loadXMLFile() {
    const xmlhttp = new XMLHttpRequest();
    // Using a more reliable XML source
    const url = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.yahoo.com%2Frss%2F';
    
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4) {
            if (xmlhttp.status == 200) {
                const response = JSON.parse(xmlhttp.responseText);
                // Convert JSON to XML-like string for display
                let xmlString = '<rss>\n';
                response.items.forEach(item => {
                    xmlString += `  <item>\n    <title>${item.title}</title>\n    <link>${item.link}</link>\n  </item>\n`;
                });
                xmlString += '</rss>';
                document.getElementById("quotes").innerHTML = xmlString;
            } else {
                document.getElementById("quotes").innerHTML = "Error loading XML file. Status: " + xmlhttp.status;
            }
        }
    };

    xmlhttp.open("GET", url, true);
    xmlhttp.send();
}

// Exercise 3: Parse and display XML in table
function loadAndParseXML() {
    const xmlhttp = new XMLHttpRequest();
    const url = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.yahoo.com%2Frss%2F';
    
    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4) {
            if (xmlhttp.status == 200) {
                const response = JSON.parse(xmlhttp.responseText);
                let tableHTML = `
                    <table>
                        <tr>
                            <th>Title</th>
                            <th>Link</th>
                        </tr>
                `;

                response.items.forEach(item => {
                    tableHTML += `
                        <tr>
                            <td>${item.title}</td>
                            <td><a href="${item.link}" target="_blank">Read more</a></td>
                        </tr>
                    `;
                });

                tableHTML += '</table>';
                document.getElementById("tabledata").innerHTML = tableHTML;
            } else {
                document.getElementById("tabledata").innerHTML = "Error loading XML file. Status: " + xmlhttp.status;
            }
        }
    };

    xmlhttp.open("GET", url, true);
    xmlhttp.send();
}

// Exercise 4: Load and parse news feed
function loadAndParseNews(feedUrl) {
    const xmlhttp = new XMLHttpRequest();
    // Use the GitHub-hosted XML file for Yahoo news
    const yahooUrl = 'https://meijastiina.github.io/news_rss_topstories.xml';
    // Use HTTPS for Iltalehti
    const iltaUrl = 'https://www.iltalehti.fi/rss/uutiset.xml';
    
    const url = feedUrl.includes('yahoo') ? yahooUrl : iltaUrl;

    xmlhttp.onreadystatechange = function() {
        if (xmlhttp.readyState == 4) {
            if (xmlhttp.status == 200) {
                const xmlDoc = xmlhttp.responseXML;
                const items = xmlDoc.getElementsByTagName('item');
                let newsHTML = '<ul style="list-style-type: none; padding: 0;">';

                for (let i = 0; i < items.length; i++) {
                    const title = items[i].getElementsByTagName('title')[0]?.textContent || '';
                    const link = items[i].getElementsByTagName('link')[0]?.textContent || '#';
                    newsHTML += `
                        <li style="margin: 10px 0; padding: 10px; border-bottom: 1px solid #ddd;">
                            <a href="${link}" target="_blank" style="color: #0066cc; text-decoration: none;">
                                ${title}
                            </a>
                        </li>
                    `;
                }

                newsHTML += '</ul>';
                document.getElementById("newsfeed").innerHTML = newsHTML;
            } else {
                document.getElementById("newsfeed").innerHTML = "Error loading news feed";
            }
        }
    };

    xmlhttp.open("GET", url, true);
    xmlhttp.send();
}