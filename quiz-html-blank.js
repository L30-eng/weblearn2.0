const htmlBlankChallenges = [
    {
        topicLabel: "TOPIC 1 FILL IN THE BLANK",
        topicTitle: "First Introduction to HTML",
        items: [
            {
                q: "Complete the HTML5 doctype declaration:",
                code: "<!_____ html>",
                placeholder: "Type missing keyword...",
                answers: ["doctype"],
                displayAnswer: "DOCTYPE",
                explanation: "HTML5 documents begin with <!DOCTYPE html>."
            },
            {
                q: "Which root element wraps the entire HTML document?",
                code: "<____>\n  <head><title>WebLearn</title></head>\n  <body>Hello</body>\n</____>",
                placeholder: "Type tag name...",
                answers: ["html"],
                displayAnswer: "html",
                explanation: "The root element of an HTML page is <html>...</html>."
            },
            {
                q: "Which section holds metadata such as the page title?",
                code: "<____>\n  <title>My First Page</title>\n</____>",
                placeholder: "Type tag name...",
                answers: ["head"],
                displayAnswer: "head",
                explanation: "Document metadata like <title> goes inside <head>."
            },
            {
                q: "Which tag contains the visible content displayed in the browser window?",
                code: "<____>\n  <h1>Welcome!</h1>\n</____>",
                placeholder: "Type tag name...",
                answers: ["body"],
                displayAnswer: "body",
                explanation: "Visible webpage content belongs inside <body>."
            },
            {
                q: "Which tag sets the title shown on the browser tab?",
                code: "<head>\n  <_____>HTML Basics</_____>\n</head>",
                placeholder: "Type tag name...",
                answers: ["title"],
                displayAnswer: "title",
                explanation: "Use <title> inside <head> to set the browser tab title."
            }
        ]
    },
    {
        topicLabel: "TOPIC 2 FILL IN THE BLANK",
        topicTitle: "HTML Elements",
        items: [
            {
                q: "Complete the paragraph tag around this text:",
                code: "<_>This is a paragraph.</_>",
                placeholder: "Type tag name...",
                answers: ["p"],
                displayAnswer: "p",
                explanation: "Paragraph elements use <p>...</p>."
            },
            {
                q: "Which empty element inserts a line break?",
                code: "Line one<__>Line two",
                placeholder: "Type tag name...",
                answers: ["br", "<br>", "<br/>", "<br />"],
                displayAnswer: "br",
                explanation: "<br> creates a single line break."
            },
            {
                q: "Which empty element creates a horizontal line / thematic break?",
                code: "<p>Section 1</p>\n<__>\n<p>Section 2</p>",
                placeholder: "Type tag name...",
                answers: ["hr", "<hr>", "<hr/>", "<hr />"],
                displayAnswer: "hr",
                explanation: "<hr> creates a horizontal rule."
            },
            {
                q: "Complete the generic block container tag:",
                code: "<___ class=\"container\">Content</___>",
                placeholder: "Type tag name...",
                answers: ["div"],
                displayAnswer: "div",
                explanation: "<div> is a generic block-level container element."
            },
            {
                q: "What character is placed before the tag name in a closing tag?",
                code: "<p>Hello<_p>",
                placeholder: "Type symbol...",
                answers: ["/"],
                displayAnswer: "/",
                explanation: "Closing tags start with </ (forward slash)."
            }
        ]
    },
    {
        topicLabel: "TOPIC 3 FILL IN THE BLANK",
        topicTitle: "HTML Attributes",
        items: [
            {
                q: "Which attribute specifies the destination URL of a hyperlink?",
                code: "<a ____=\"https://example.com\">Visit</a>",
                placeholder: "Type attribute name...",
                answers: ["href"],
                displayAnswer: "href",
                explanation: "The href attribute sets the link destination."
            },
            {
                q: "Which attribute specifies the image file source on an <img> tag?",
                code: "<img ___=\"logo.png\" alt=\"Logo\">",
                placeholder: "Type attribute name...",
                answers: ["src"],
                displayAnswer: "src",
                explanation: "Use src to specify the image path or URL."
            },
            {
                q: "Which attribute provides alternative text for an image?",
                code: "<img src=\"cat.jpg\" ___=\"A cute cat\">",
                placeholder: "Type attribute name...",
                answers: ["alt"],
                displayAnswer: "alt",
                explanation: "The alt attribute provides alternative text for images."
            },
            {
                q: "Which attribute is used to apply inline CSS directly to an element?",
                code: "<p _____=\"color: green;\">Success</p>",
                placeholder: "Type attribute name...",
                answers: ["style"],
                displayAnswer: "style",
                explanation: "Use style=\"...\" for inline CSS styling."
            },
            {
                q: "Which attribute gives an element a unique identifier on a page?",
                code: "<header __=\"main-header\">Top</header>",
                placeholder: "Type attribute name...",
                answers: ["id"],
                displayAnswer: "id",
                explanation: "The id attribute provides a unique identifier."
            }
        ]
    },
    {
        topicLabel: "TOPIC 4 FILL IN THE BLANK",
        topicTitle: "HTML Values",
        items: [
            {
                q: "What symbol separates an attribute name from its value?",
                code: "<a href_\"https://example.com\">Link</a>",
                placeholder: "Type symbol...",
                answers: ["="],
                displayAnswer: "=",
                explanation: "Use an equals sign (=) between the attribute and its value."
            },
            {
                q: "Complete the attribute value for this link to Google:",
                code: "<a href=\"____________________\">Google</a>",
                placeholder: "Type URL value...",
                answers: ["https://www.google.com", "https://google.com", "http://www.google.com", "http://google.com"],
                displayAnswer: "https://www.google.com",
                explanation: "Provide a valid URL value such as https://www.google.com."
            },
            {
                q: "What character pair typically encloses HTML attribute values?",
                code: "Quotes: _  _",
                placeholder: "Type quote characters...",
                answers: ["\"\"", "''", "\" \""],
                displayAnswer: "\"\"",
                explanation: "Attribute values in HTML are enclosed in quotation marks (\" \" or ' ')."
            },
            {
                q: "Complete the width attribute value for a 300px-wide image:",
                code: "<img src=\"photo.jpg\" width=\"___\" alt=\"Photo\">",
                placeholder: "Type number...",
                answers: ["300", "300px"],
                displayAnswer: "300",
                explanation: "Numeric dimension values like \"300\" set the width."
            },
            {
                q: "Complete the class value for a card component:",
                code: "<div class=\"____\">Card Box</div>",
                placeholder: "Type class name...",
                answers: ["card"],
                displayAnswer: "card",
                explanation: "A descriptive class name like \"card\" groups styled elements."
            }
        ]
    },
    {
        topicLabel: "TOPIC 5 FILL IN THE BLANK",
        topicTitle: "HTML Buttons",
        items: [
            {
                q: "Which HTML tag creates a clickable button element?",
                code: "<______ type=\"button\">Click Me</______>",
                placeholder: "Type tag name...",
                answers: ["button"],
                displayAnswer: "button",
                explanation: "Use <button>...</button> to create a button."
            },
            {
                q: "Which button type submits form data?",
                code: "<button type=\"______\">Submit</button>",
                placeholder: "Type button type...",
                answers: ["submit"],
                displayAnswer: "submit",
                explanation: "Use type=\"submit\" for form submission buttons."
            },
            {
                q: "Which button type resets form fields to their initial values?",
                code: "<button type=\"_____\">Reset</button>",
                placeholder: "Type button type...",
                answers: ["reset"],
                displayAnswer: "reset",
                explanation: "Use type=\"reset\" to reset form controls."
            },
            {
                q: "Which attribute disables a button so users cannot click it?",
                code: "<button type=\"button\" ________>Disabled</button>",
                placeholder: "Type attribute name...",
                answers: ["disabled"],
                displayAnswer: "disabled",
                explanation: "The disabled attribute prevents interaction with the button."
            },
            {
                q: "Complete the text label inside this button:",
                code: "<button type=\"button\">____ Now</button>",
                placeholder: "Type word...",
                answers: ["start", "join", "buy", "play", "send"],
                displayAnswer: "Start",
                explanation: "Text inside <button>...</button> becomes the button label."
            }
        ]
    },
    {
        topicLabel: "TOPIC 6 FILL IN THE BLANK",
        topicTitle: "HTML Headings (<h1> to <h6>)",
        items: [
            {
                q: "Which tag creates the largest main heading?",
                code: "<__>Main Page Title</__>",
                placeholder: "Type heading tag...",
                answers: ["h1"],
                displayAnswer: "h1",
                explanation: "<h1> is the largest and primary heading level."
            },
            {
                q: "Which tag creates the smallest heading level in HTML?",
                code: "<__>Fine Heading</__>",
                placeholder: "Type heading tag...",
                answers: ["h6"],
                displayAnswer: "h6",
                explanation: "<h6> is the smallest heading level (from h1 to h6)."
            },
            {
                q: "Complete the second-level heading tag:",
                code: "<__>Section Heading</__>",
                placeholder: "Type heading tag...",
                answers: ["h2"],
                displayAnswer: "h2",
                explanation: "<h2> represents a second-level heading."
            },
            {
                q: "How many heading levels exist in HTML (1 to _)?",
                code: "Heading levels: h1 to h_",
                placeholder: "Type number...",
                answers: ["6"],
                displayAnswer: "6",
                explanation: "HTML provides six heading levels: <h1> through <h6>."
            },
            {
                q: "Complete the closing tag for a level-three heading:",
                code: "<h3>Subheading<___>",
                placeholder: "Type closing tag...",
                answers: ["</h3>"],
                displayAnswer: "</h3>",
                explanation: "Close an <h3> element with </h3>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 7 FILL IN THE BLANK",
        topicTitle: "Emphasis & Italics (<em> & <i>)",
        items: [
            {
                q: "Which tag adds semantic stress emphasis to text?",
                code: "<p>You <__>must</__> practice daily.</p>",
                placeholder: "Type tag name...",
                answers: ["em"],
                displayAnswer: "em",
                explanation: "<em> indicates emphasis that changes the meaning or stress of a sentence."
            },
            {
                q: "Which tag is commonly used for foreign phrases or technical terms in italic style?",
                code: "<p>The phrase <_>bona fide</_> means in good faith.</p>",
                placeholder: "Type tag name...",
                answers: ["i"],
                displayAnswer: "i",
                explanation: "<i> is used for text in an alternate voice, idiom, or technical term."
            },
            {
                q: "Complete the closing tag for <em>:",
                code: "<p>Read <em>carefully<____>.</p>",
                placeholder: "Type closing tag...",
                answers: ["</em>"],
                displayAnswer: "</em>",
                explanation: "Close <em> with </em>."
            },
            {
                q: "Complete the closing tag for <i>:",
                code: "<p>Genus: <_>Homo sapiens<_></p>",
                placeholder: "Type tag / closing tag...",
                answers: ["i", "/i", "</i>"],
                displayAnswer: "i",
                explanation: "Wrap taxonomic names like Homo sapiens in <i>...</i>."
            },
            {
                q: "What visual style do browsers apply by default to both <em> and <i>?",
                code: "Default visual style: ______",
                placeholder: "Type style name...",
                answers: ["italic", "italics"],
                displayAnswer: "italic",
                explanation: "Both <em> and <i> render text in italic by default."
            }
        ]
    },
    {
        topicLabel: "TOPIC 8 FILL IN THE BLANK",
        topicTitle: "Strong Importance & Bold (<strong> & <b>)",
        items: [
            {
                q: "Which tag indicates strong importance, seriousness, or urgency?",
                code: "<p><______>Warning:</______> High voltage.</p>",
                placeholder: "Type tag name...",
                answers: ["strong"],
                displayAnswer: "strong",
                explanation: "<strong> indicates strong importance or urgency."
            },
            {
                q: "Which tag draws visual attention to keywords without extra semantic urgency?",
                code: "<p>Keywords: <_>HTML</_>, <_>CSS</_></p>",
                placeholder: "Type tag name...",
                answers: ["b"],
                displayAnswer: "b",
                explanation: "<b> draws visual attention to text without implying strong importance."
            },
            {
                q: "Complete the closing tag for <strong>:",
                code: "<p><strong>Important<_________></p>",
                placeholder: "Type closing tag...",
                answers: ["</strong>"],
                displayAnswer: "</strong>",
                explanation: "Close <strong> with </strong>."
            },
            {
                q: "What visual style do browsers apply by default to <strong> and <b>?",
                code: "Default visual style: ____",
                placeholder: "Type style name...",
                answers: ["bold"],
                displayAnswer: "bold",
                explanation: "Both <strong> and <b> render text in bold by default."
            },
            {
                q: "Complete the closing tag for <b>:",
                code: "<p><b>Note<___> Check your code.</p>",
                placeholder: "Type closing tag...",
                answers: ["</b>"],
                displayAnswer: "</b>",
                explanation: "Close <b> with </b>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 9 FILL IN THE BLANK",
        topicTitle: "Underlines & Highlights (<u> & <mark>)",
        items: [
            {
                q: "Which tag highlights text to show relevance or search matches?",
                code: "<p>Matched word: <____>element</____></p>",
                placeholder: "Type tag name...",
                answers: ["mark"],
                displayAnswer: "mark",
                explanation: "<mark> highlights text for reference or search relevance."
            },
            {
                q: "Which tag underlines text for non-textual annotations like misspelled words?",
                code: "<p>Check <_>recieve</_> spelling.</p>",
                placeholder: "Type tag name...",
                answers: ["u"],
                displayAnswer: "u",
                explanation: "<u> renders underlined text for annotations such as spelling notes."
            },
            {
                q: "What is the default highlight color of <mark> in most browsers?",
                code: "Default <mark> color: ______",
                placeholder: "Type color...",
                answers: ["yellow"],
                displayAnswer: "yellow",
                explanation: "Most browsers highlight <mark> text with a yellow background by default."
            },
            {
                q: "Complete the closing tag for <mark>:",
                code: "<p><mark>Important note<______></p>",
                placeholder: "Type closing tag...",
                answers: ["</mark>"],
                displayAnswer: "</mark>",
                explanation: "Close <mark> with </mark>."
            },
            {
                q: "Complete the closing tag for <u>:",
                code: "<p><u>Underlined text<___></p>",
                placeholder: "Type closing tag...",
                answers: ["</u>"],
                displayAnswer: "</u>",
                explanation: "Close <u> with </u>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 10 FILL IN THE BLANK",
        topicTitle: "Code, Keys & Output (<code>, <kbd>, <samp>)",
        items: [
            {
                q: "Which tag represents a short fragment of computer code?",
                code: "<p>Use the <____>&lt;p&gt;</____> tag.</p>",
                placeholder: "Type tag name...",
                answers: ["code"],
                displayAnswer: "code",
                explanation: "<code> represents computer code snippets."
            },
            {
                q: "Which tag represents keyboard input such as pressing Ctrl + S?",
                code: "<p>Press <___>Ctrl</___> + <___>S</___></p>",
                placeholder: "Type tag name...",
                answers: ["kbd"],
                displayAnswer: "kbd",
                explanation: "<kbd> represents user keyboard input."
            },
            {
                q: "Which tag represents sample output from a computer program?",
                code: "<p>Output: <____>Hello World</____></p>",
                placeholder: "Type tag name...",
                answers: ["samp"],
                displayAnswer: "samp",
                explanation: "<samp> represents sample output from a program or system."
            },
            {
                q: "What font family style do <code>, <kbd>, and <samp> typically use?",
                code: "Default font style: _________",
                placeholder: "Type font style...",
                answers: ["monospace"],
                displayAnswer: "monospace",
                explanation: "Code, keyboard, and sample output tags use a monospace font by default."
            },
            {
                q: "Complete the closing tag for <code>:",
                code: "<p><code>console.log()</code> -> <______>code</______></p>",
                placeholder: "Type closing tag...",
                answers: ["</code>"],
                displayAnswer: "</code>",
                explanation: "Close <code> with </code>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 11 FILL IN THE BLANK",
        topicTitle: "Subscript, Superscript, Quotes & Fine Print",
        items: [
            {
                q: "Which tag lowers text below the baseline (e.g., the 2 in H2O)?",
                code: "<p>H<___>2</___>O</p>",
                placeholder: "Type tag name...",
                answers: ["sub"],
                displayAnswer: "sub",
                explanation: "<sub> renders subscript text below the normal baseline."
            },
            {
                q: "Which tag raises text above the baseline (e.g., the 2 in x²)?",
                code: "<p>x<___>2</___></p>",
                placeholder: "Type tag name...",
                answers: ["sup"],
                displayAnswer: "sup",
                explanation: "<sup> renders superscript text above the normal baseline."
            },
            {
                q: "Which tag marks a short inline quotation inside a sentence?",
                code: "<p>He said <_>HTML is fun</_>.</p>",
                placeholder: "Type tag name...",
                answers: ["q"],
                displayAnswer: "q",
                explanation: "<q> is used for short inline quotations."
            },
            {
                q: "Which tag is used for side comments or fine print?",
                code: "<_____>All rights reserved.</_____>",
                placeholder: "Type tag name...",
                answers: ["small"],
                displayAnswer: "small",
                explanation: "<small> represents fine print, side comments, or legal disclaimers."
            },
            {
                q: "Complete the chemical formula for carbon dioxide using subscript:",
                code: "<p>CO<___>2</___></p>",
                placeholder: "Type tag name...",
                answers: ["sub"],
                displayAnswer: "sub",
                explanation: "Use <sub>2</sub> for subscript numbers in chemical formulas."
            }
        ]
    },
    {
        topicLabel: "TOPIC 12 FILL IN THE BLANK",
        topicTitle: "HTML Links",
        items: [
            {
                q: "Which HTML tag creates a hyperlink?",
                code: "<_ href=\"index.html\">Home</_>",
                placeholder: "Type tag name...",
                answers: ["a"],
                displayAnswer: "a",
                explanation: "The anchor element <a> creates hyperlinks."
            },
            {
                q: "Which attribute sets the URL or destination of a link?",
                code: "<a ____=\"https://developer.mozilla.org\">MDN</a>",
                placeholder: "Type attribute name...",
                answers: ["href"],
                displayAnswer: "href",
                explanation: "href specifies the target URL of an <a> link."
            },
            {
                q: "Which target value opens a link in a new tab or window?",
                code: "<a href=\"https://example.com\" target=\"______\">Open</a>",
                placeholder: "Type target value...",
                answers: ["_blank"],
                displayAnswer: "_blank",
                explanation: "target=\"_blank\" opens the linked document in a new tab or window."
            },
            {
                q: "Which prefix is used in href to create an email link?",
                code: "<a href=\"______:info@example.com\">Send Email</a>",
                placeholder: "Type scheme prefix...",
                answers: ["mailto"],
                displayAnswer: "mailto",
                explanation: "Use mailto: before the email address inside href."
            },
            {
                q: "Which symbol precedes an element's id in an internal anchor link?",
                code: "<a href=\"_contact\">Contact Section</a>",
                placeholder: "Type symbol...",
                answers: ["#"],
                displayAnswer: "#",
                explanation: "Internal anchor links to an id start with # (e.g., href=\"#contact\")."
            }
        ]
    },
    {
        topicLabel: "TOPIC 13 FILL IN THE BLANK",
        topicTitle: "HTML List",
        items: [
            {
                q: "Which tag creates a bulleted (unordered) list?",
                code: "<__>\n  <li>HTML</li>\n  <li>CSS</li>\n</__>",
                placeholder: "Type tag name...",
                answers: ["ul"],
                displayAnswer: "ul",
                explanation: "<ul> creates an unordered list."
            },
            {
                q: "Which tag creates a numbered (ordered) list?",
                code: "<__>\n  <li>First</li>\n  <li>Second</li>\n</__>",
                placeholder: "Type tag name...",
                answers: ["ol"],
                displayAnswer: "ol",
                explanation: "<ol> creates an ordered list."
            },
            {
                q: "Which tag defines each item inside a <ul> or <ol>?",
                code: "<ul>\n  <__>Item 1</__>\n</ul>",
                placeholder: "Type tag name...",
                answers: ["li"],
                displayAnswer: "li",
                explanation: "<li> represents a list item."
            },
            {
                q: "Which tag creates a description list?",
                code: "<__>\n  <dt>Term</dt>\n  <dd>Definition</dd>\n</__>",
                placeholder: "Type tag name...",
                answers: ["dl"],
                displayAnswer: "dl",
                explanation: "<dl> creates a description list."
            },
            {
                q: "Which tag defines the term inside a description list?",
                code: "<dl>\n  <__>WWW</__>\n  <dd>World Wide Web</dd>\n</dl>",
                placeholder: "Type tag name...",
                answers: ["dt"],
                displayAnswer: "dt",
                explanation: "<dt> defines a term/name in a description list."
            }
        ]
    },
    {
        topicLabel: "TOPIC 14 FILL IN THE BLANK",
        topicTitle: "HTML Tables",
        items: [
            {
                q: "Which tag creates an HTML table?",
                code: "<_____>\n  <tr><td>Row 1</td></tr>\n</_____>",
                placeholder: "Type tag name...",
                answers: ["table"],
                displayAnswer: "table",
                explanation: "<table> defines an HTML table."
            },
            {
                q: "Which tag defines a table row?",
                code: "<table>\n  <__>\n    <td>Cell</td>\n  </__>\n</table>",
                placeholder: "Type tag name...",
                answers: ["tr"],
                displayAnswer: "tr",
                explanation: "<tr> defines a row inside a table."
            },
            {
                q: "Which tag defines a standard data cell in a table?",
                code: "<tr>\n  <__>Data</__>\n</tr>",
                placeholder: "Type tag name...",
                answers: ["td"],
                displayAnswer: "td",
                explanation: "<td> defines a table data cell."
            },
            {
                q: "Which tag defines a header cell in a table?",
                code: "<tr>\n  <__>Header</__>\n</tr>",
                placeholder: "Type tag name...",
                answers: ["th"],
                displayAnswer: "th",
                explanation: "<th> defines a table header cell."
            },
            {
                q: "Which attribute lets a table cell span across multiple columns?",
                code: "<td _______=\"2\">Merged Columns</td>",
                placeholder: "Type attribute name...",
                answers: ["colspan"],
                displayAnswer: "colspan",
                explanation: "colspan specifies how many columns a cell spans."
            }
        ]
    },
    {
        topicLabel: "TOPIC 15 FILL IN THE BLANK",
        topicTitle: "HTML Form",
        items: [
            {
                q: "Which tag creates an HTML form?",
                code: "<____ action=\"/submit\" method=\"post\">\n  <input type=\"text\">\n</____>",
                placeholder: "Type tag name...",
                answers: ["form"],
                displayAnswer: "form",
                explanation: "<form> wraps form inputs and controls."
            },
            {
                q: "Which input type masks characters for password entry?",
                code: "<input type=\"________\">",
                placeholder: "Type input type...",
                answers: ["password"],
                displayAnswer: "password",
                explanation: "Use type=\"password\" for password fields."
            },
            {
                q: "Which element creates a multi-line text input area?",
                code: "<________ rows=\"4\" cols=\"30\"></________>",
                placeholder: "Type tag name...",
                answers: ["textarea"],
                displayAnswer: "textarea",
                explanation: "<textarea> creates a multi-line text input."
            },
            {
                q: "Which element creates a drop-down selection list?",
                code: "<______ name=\"city\">\n  <option value=\"ipil\">Ipil</option>\n</______>",
                placeholder: "Type tag name...",
                answers: ["select"],
                displayAnswer: "select",
                explanation: "<select> creates a drop-down list of <option> items."
            },
            {
                q: "Which attribute makes a form field required before submission?",
                code: "<input type=\"email\" ________>",
                placeholder: "Type attribute name...",
                answers: ["required"],
                displayAnswer: "required",
                explanation: "The required attribute marks an input field as mandatory."
            }
        ]
    },
    {
        topicLabel: "TOPIC 16 FILL IN THE BLANK",
        topicTitle: "HTML Style",
        items: [
            {
                q: "Which CSS property changes the text color?",
                code: "<p style=\"_____: #1e293b;\">Text</p>",
                placeholder: "Type CSS property...",
                answers: ["color"],
                displayAnswer: "color",
                explanation: "Use color to set the text color."
            },
            {
                q: "Which CSS property sets the background color of an element?",
                code: "<div style=\"________________: #f8fafc;\">Box</div>",
                placeholder: "Type CSS property...",
                answers: ["background-color", "background"],
                displayAnswer: "background-color",
                explanation: "Use background-color to change the background color."
            },
            {
                q: "Which CSS property changes the size of the font?",
                code: "<h1 style=\"_________: 28px;\">Title</h1>",
                placeholder: "Type CSS property...",
                answers: ["font-size"],
                displayAnswer: "font-size",
                explanation: "Use font-size to control text size."
            },
            {
                q: "Which CSS property aligns text horizontally (e.g., center)?",
                code: "<p style=\"__________: center;\">Centered</p>",
                placeholder: "Type CSS property...",
                answers: ["text-align"],
                displayAnswer: "text-align",
                explanation: "Use text-align to align text horizontally."
            },
            {
                q: "Which CSS property adds space inside an element's border?",
                code: "<div style=\"_______: 16px;\">Padded Box</div>",
                placeholder: "Type CSS property...",
                answers: ["padding"],
                displayAnswer: "padding",
                explanation: "padding adds inner spacing between content and border."
            }
        ]
    },
    {
        topicLabel: "TOPIC 17 FILL IN THE BLANK",
        topicTitle: "HTML Image",
        items: [
            {
                q: "Which tag embeds an image in HTML?",
                code: "<___ src=\"picture.png\" alt=\"Picture\">",
                placeholder: "Type tag name...",
                answers: ["img"],
                displayAnswer: "img",
                explanation: "Use <img> to embed images."
            },
            {
                q: "Which attribute gives the path or URL of the image?",
                code: "<img ___=\"images/hero.jpg\" alt=\"Hero\">",
                placeholder: "Type attribute name...",
                answers: ["src"],
                displayAnswer: "src",
                explanation: "src specifies the image file path or URL."
            },
            {
                q: "Which attribute provides fallback text if the image cannot load?",
                code: "<img src=\"hero.jpg\" ___=\"Hero banner\">",
                placeholder: "Type attribute name...",
                answers: ["alt"],
                displayAnswer: "alt",
                explanation: "alt provides alternative text for accessibility and fallback."
            },
            {
                q: "Which tag groups an image with its caption?",
                code: "<______>\n  <img src=\"chart.png\" alt=\"Chart\">\n  <figcaption>Chart 1</figcaption>\n</______>",
                placeholder: "Type tag name...",
                answers: ["figure"],
                displayAnswer: "figure",
                explanation: "<figure> wraps media content such as an image and <figcaption>."
            },
            {
                q: "Which tag provides the caption inside a <figure>?",
                code: "<figure>\n  <img src=\"map.png\" alt=\"Map\">\n  <__________>Campus Map</__________>\n</figure>",
                placeholder: "Type tag name...",
                answers: ["figcaption"],
                displayAnswer: "figcaption",
                explanation: "<figcaption> provides a caption for a <figure> element."
            }
        ]
    },
    {
        topicLabel: "TOPIC 18 FILL IN THE BLANK",
        topicTitle: "HTML Audio",
        items: [
            {
                q: "Which tag embeds audio content in HTML?",
                code: "<_____ src=\"audio.mp3\" controls></_____>",
                placeholder: "Type tag name...",
                answers: ["audio"],
                displayAnswer: "audio",
                explanation: "Use <audio> to embed sound or audio files."
            },
            {
                q: "Which attribute displays play, pause, and volume controls?",
                code: "<audio src=\"song.mp3\" ________></audio>",
                placeholder: "Type attribute name...",
                answers: ["controls"],
                displayAnswer: "controls",
                explanation: "Add controls so users can control audio playback."
            },
            {
                q: "Which attribute makes audio replay automatically when it ends?",
                code: "<audio src=\"beat.mp3\" controls ____></audio>",
                placeholder: "Type attribute name...",
                answers: ["loop"],
                displayAnswer: "loop",
                explanation: "The loop attribute restarts playback automatically."
            },
            {
                q: "Which attribute silences the audio output?",
                code: "<audio src=\"sound.mp3\" controls _____></audio>",
                placeholder: "Type attribute name...",
                answers: ["muted"],
                displayAnswer: "muted",
                explanation: "The muted attribute mutes audio output."
            },
            {
                q: "Which child tag specifies an audio source file?",
                code: "<audio controls>\n  <______ src=\"track.mp3\" type=\"audio/mpeg\">\n</audio>",
                placeholder: "Type tag name...",
                answers: ["source"],
                displayAnswer: "source",
                explanation: "<source> defines media resources inside <audio> or <video>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 19 FILL IN THE BLANK",
        topicTitle: "HTML Video",
        items: [
            {
                q: "Which tag embeds video content in HTML?",
                code: "<_____ src=\"demo.mp4\" controls></_____>",
                placeholder: "Type tag name...",
                answers: ["video"],
                displayAnswer: "video",
                explanation: "Use <video> to embed video files."
            },
            {
                q: "Which attribute displays video playback controls?",
                code: "<video src=\"clip.mp4\" ________></video>",
                placeholder: "Type attribute name...",
                answers: ["controls"],
                displayAnswer: "controls",
                explanation: "The controls attribute shows video playback controls."
            },
            {
                q: "Which attribute sets a preview image shown before the video plays?",
                code: "<video src=\"clip.mp4\" controls ______=\"poster.jpg\"></video>",
                placeholder: "Type attribute name...",
                answers: ["poster"],
                displayAnswer: "poster",
                explanation: "poster specifies an image to display before playback begins."
            },
            {
                q: "Which attribute makes the video loop continuously?",
                code: "<video src=\"bg.mp4\" ____ muted></video>",
                placeholder: "Type attribute name...",
                answers: ["loop"],
                displayAnswer: "loop",
                explanation: "The loop attribute replays the video continuously."
            },
            {
                q: "Which attribute mutes the video's sound?",
                code: "<video src=\"bg.mp4\" autoplay _____></video>",
                placeholder: "Type attribute name...",
                answers: ["muted"],
                displayAnswer: "muted",
                explanation: "The muted attribute mutes the video audio."
            }
        ]
    },
    {
        topicLabel: "TOPIC 20 FILL IN THE BLANK",
        topicTitle: "HTML href",
        items: [
            {
                q: "Complete the attribute name that sets a link's target URL:",
                code: "<a ____=\"courses.html\">Courses</a>",
                placeholder: "Type attribute name...",
                answers: ["href"],
                displayAnswer: "href",
                explanation: "href defines the hyperlink reference/destination."
            },
            {
                q: "Complete the href value to jump to an element with id=\"faq\":",
                code: "<a href=\"____\">Go to FAQ</a>",
                placeholder: "Type anchor value...",
                answers: ["#faq"],
                displayAnswer: "#faq",
                explanation: "Prefix the element id with # (href=\"#faq\")."
            },
            {
                q: "Complete the href value for an email link to help@weblearn.edu:",
                code: "<a href=\"______________________\">Email Support</a>",
                placeholder: "Type mailto link...",
                answers: ["mailto:help@weblearn.edu"],
                displayAnswer: "mailto:help@weblearn.edu",
                explanation: "Email links use the mailto: scheme."
            },
            {
                q: "What happens if an <a> tag has no ____ attribute? (Type attribute name)",
                code: "Missing attribute: ____",
                placeholder: "Type attribute name...",
                answers: ["href"],
                displayAnswer: "href",
                explanation: "Without an href attribute, an <a> tag is a placeholder anchor rather than a clickable link."
            },
            {
                q: "Complete the link to https://example.com:",
                code: "<a href=\"____________________\">Example Site</a>",
                placeholder: "Type URL...",
                answers: ["https://example.com", "https://www.example.com"],
                displayAnswer: "https://example.com",
                explanation: "Include https:// for external web addresses."
            }
        ]
    },
    {
        topicLabel: "TOPIC 21 FILL IN THE BLANK",
        topicTitle: "HTML src",
        items: [
            {
                q: "Complete the attribute name that specifies an image source:",
                code: "<img ___=\"avatar.png\" alt=\"Avatar\">",
                placeholder: "Type attribute name...",
                answers: ["src"],
                displayAnswer: "src",
                explanation: "src specifies the source path or URL of the image."
            },
            {
                q: "What word does the src attribute stand for?",
                code: "src = ______",
                placeholder: "Type word...",
                answers: ["source"],
                displayAnswer: "source",
                explanation: "src stands for source."
            },
            {
                q: "Complete the src attribute on this external script tag:",
                code: "<script ___=\"main.js\"></script>",
                placeholder: "Type attribute name...",
                answers: ["src"],
                displayAnswer: "src",
                explanation: "External scripts use src=\"main.js\"."
            },
            {
                q: "Complete the image filename in this src attribute:",
                code: "<img src=\"_________\" alt=\"Logo\">",
                placeholder: "Type filename...",
                answers: ["logo.png", "logo.jpg", "logo.svg"],
                displayAnswer: "logo.png",
                explanation: "Provide the exact file name (and folder path if needed) in src."
            },
            {
                q: "Complete the src attribute on this audio tag:",
                code: "<audio ___=\"chime.mp3\" controls></audio>",
                placeholder: "Type attribute name...",
                answers: ["src"],
                displayAnswer: "src",
                explanation: "<audio> can use src to point to the audio file."
            }
        ]
    },
    {
        topicLabel: "TOPIC 22 FILL IN THE BLANK",
        topicTitle: "HTML class",
        items: [
            {
                q: "Which attribute groups elements for shared styling or scripting?",
                code: "<div _____=\"badge\">New</div>",
                placeholder: "Type attribute name...",
                answers: ["class"],
                displayAnswer: "class",
                explanation: "Use the class attribute to group elements."
            },
            {
                q: "Which symbol is used in CSS to select a class name?",
                code: "CSS class selector: _card",
                placeholder: "Type symbol...",
                answers: ["."],
                displayAnswer: ".",
                explanation: "In CSS, a leading dot (.) selects elements by class."
            },
            {
                q: "How do you separate multiple class names inside one HTML class attribute?",
                code: "Separator: _____ (or space)",
                placeholder: "Type separator word...",
                answers: ["space", "spaces", " "],
                displayAnswer: "space",
                explanation: "Separate multiple class names with spaces, e.g., class=\"btn btn-primary\"."
            },
            {
                q: "Complete the class attribute on this button:",
                code: "<button class=\"___\">Click</button>",
                placeholder: "Type class name...",
                answers: ["btn", "button"],
                displayAnswer: "btn",
                explanation: "Give the button a class name such as \"btn\"."
            },
            {
                q: "Can multiple HTML elements share the same class name? (yes/no)",
                code: "Shared class across elements: ___",
                placeholder: "Type yes or no...",
                answers: ["yes"],
                displayAnswer: "yes",
                explanation: "Yes, multiple elements can share the same class name."
            }
        ]
    },
    {
        topicLabel: "TOPIC 23 FILL IN THE BLANK",
        topicTitle: "HTML Id",
        items: [
            {
                q: "Which attribute gives an element a unique identifier on a page?",
                code: "<section __=\"about-section\">About</section>",
                placeholder: "Type attribute name...",
                answers: ["id"],
                displayAnswer: "id",
                explanation: "Use the id attribute for a unique element identifier."
            },
            {
                q: "Which symbol is used in CSS to select an element by its id?",
                code: "CSS id selector: _navbar",
                placeholder: "Type symbol...",
                answers: ["#"],
                displayAnswer: "#",
                explanation: "In CSS, a hash (#) selects an element by its id."
            },
            {
                q: "Should an id value be unique within a single HTML page? (yes/no)",
                code: "Unique id per page: ___",
                placeholder: "Type yes or no...",
                answers: ["yes"],
                displayAnswer: "yes",
                explanation: "Yes, each id should be unique within an HTML document."
            },
            {
                q: "Complete the id attribute on this footer element:",
                code: "<footer __=\"main-footer\">Footer</footer>",
                placeholder: "Type attribute name...",
                answers: ["id"],
                displayAnswer: "id",
                explanation: "Use id=\"main-footer\" to uniquely identify the footer."
            },
            {
                q: "Complete the internal link that targets id=\"top\":",
                code: "<a href=\"____\">Back to Top</a>",
                placeholder: "Type target value...",
                answers: ["#top"],
                displayAnswer: "#top",
                explanation: "Use href=\"#top\" to link to the element with id=\"top\"."
            }
        ]
    }
];


const allLessonBlanks = htmlBlankChallenges.map((item, idx) => ({
    lessonNumber: idx + 1,
    topicLabel: item.topicLabel || `TOPIC ${idx + 1} FILL IN THE BLANK`,
    topicTitle: item.topicTitle || `Lesson ${idx + 1}`,
    questions: Array.isArray(item.items) ? item.items : []
}));

// DOM References
const lessonSidebarList = document.getElementById("lessonSidebarList");
const backToModesLink = document.getElementById("backToModesLink");
const quizTopicLabel = document.getElementById("quizTopicLabel");
const quizTitle = document.getElementById("quizTitle");
const quizSubtitle = document.getElementById("quizSubtitle");
const quizProgressBadge = document.getElementById("quizProgressBadge");
const quizHeartsDisplay = document.getElementById("quizHeartsDisplay");
const quizScoreDisplay = document.getElementById("quizScoreDisplay");
const quizQuestionsContainer = document.getElementById("quizQuestionsContainer");
const submitQuizBtn = document.getElementById("submitQuizBtn");
const retryQuizBtn = document.getElementById("retryQuizBtn");
const quizResultSummary = document.getElementById("quizResultSummary");


const MAX_HEARTS = 2;
const BLANK_STORAGE_KEY = "weblearn_html_blank_unlocked_lesson"; // stores highest unlocked index (0-based)
let currentLessonIndex = 0;
let heartsRemaining = MAX_HEARTS;
let answeredQuestions = {};
let draftInputs = {};
let lastLostHeartIndex = -1;

function onBlankCompleted() {
    localStorage.setItem('weblearn_html_blank_done', '15');
}

function getHighestUnlockedIndex() {
    const saved = Number(localStorage.getItem(BLANK_STORAGE_KEY));
    if (Number.isNaN(saved) || saved < 0) return 0;
    return Math.min(saved, allLessonBlanks.length - 1);
}

function unlockNextLesson(completedIndex) {
    const currentHighest = getHighestUnlockedIndex();
    const nextIndex = Math.min(completedIndex + 1, allLessonBlanks.length - 1);
    if (nextIndex > currentHighest) {
        localStorage.setItem(BLANK_STORAGE_KEY, String(nextIndex));
    }
}

// URL ?lesson= or ?topic= support (restricted sa unlocked lessons)
const params = new URLSearchParams(window.location.search);
const initialParam = Number(params.get("lesson") ?? params.get("topic") ?? 1);
const highestUnlocked = getHighestUnlockedIndex();

if (!Number.isNaN(initialParam)) {
    const normalized = initialParam >= 1 && initialParam <= allLessonBlanks.length ? initialParam - 1 : initialParam;
    const clamped = Math.max(0, Math.min(normalized, allLessonBlanks.length - 1));
    currentLessonIndex = clamped <= highestUnlocked ? clamped : highestUnlocked;
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function normalizeAnswer(val) {
    return String(val || "").trim().toLowerCase();
}

function syncModeLinks() {
    if (backToModesLink) {
        backToModesLink.href = `quiz-html-area.html?lesson=${currentLessonIndex + 1}`;
    }
}

function renderHearts() {
    const heartsEl = document.getElementById("quizHeartsDisplay") || quizHeartsDisplay;
    if (!heartsEl) return;

    heartsEl.innerHTML = "";

    for (let i = 0; i < MAX_HEARTS; i++) {
        const isAlive = i < heartsRemaining;
        const heartSlot = document.createElement("span");
        heartSlot.className = `heart-icon ${isAlive ? "active-heart" : "lost-heart"}${
            i === lastLostHeartIndex ? " just-lost" : ""
        }`;
        heartSlot.setAttribute("aria-hidden", "true");
        heartSlot.innerHTML = `<i class="fa-solid fa-heart"></i><span class="heart-fallback">♥</span>`;
        heartsEl.appendChild(heartSlot);
    }

    heartsEl.setAttribute("aria-label", `${heartsRemaining} of ${MAX_HEARTS} hearts remaining`);
}

function renderSidebar() {
    if (!lessonSidebarList) return;
    lessonSidebarList.innerHTML = "";

    const unlockedLimit = getHighestUnlockedIndex();

    allLessonBlanks.forEach((lessonObj, idx) => {
        const isLocked = idx > unlockedLimit;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lesson-nav-btn${idx === currentLessonIndex ? " active" : ""}${isLocked ? " locked" : ""}`;
        btn.disabled = isLocked;

        if (isLocked) {
            btn.title = `Finish Lesson ${idx} first to unlock this challenge.`;
        }

        btn.innerHTML = `
            <span class="lesson-num">${isLocked ? '<i class="fa-solid fa-lock"></i>' : lessonObj.lessonNumber}</span>
            <span class="lesson-label-text">${escapeHTML(lessonObj.topicTitle)}</span>
        `;

        if (!isLocked) {
            btn.addEventListener("click", () => selectLesson(idx));
        }

        li.appendChild(btn);
        lessonSidebarList.appendChild(li);
    });
}

function updateScoreDisplay() {
    const currentLesson = allLessonBlanks[currentLessonIndex];
    const total = currentLesson.questions.length;
    const correctCount = Object.values(answeredQuestions).filter((item) => item.isCorrect).length;
    quizScoreDisplay.textContent = `Score: ${correctCount} / ${total}`;
    quizProgressBadge.textContent = `Lesson ${currentLesson.lessonNumber} of ${allLessonBlanks.length} (${total} Items)`;
}

function lockAllQuestionsOutOfHearts() {
    const inputs = quizQuestionsContainer.querySelectorAll(".blank-input");
    const checkBtns = quizQuestionsContainer.querySelectorAll(".btn-check-item");
    inputs.forEach((el) => {
        el.disabled = true;
    });
    checkBtns.forEach((btn) => {
        btn.disabled = true;
    });

    quizResultSummary.style.display = "block";
    quizResultSummary.className = "quiz-result-summary err";
    quizResultSummary.innerHTML = `
        <strong>Out of Hearts!</strong> You used all ${MAX_HEARTS} hearts on Lesson ${currentLessonIndex + 1}. Click <strong>Reset / Try Again</strong> to retry this fill-in-the-blank lesson.
    `;
}

function checkSingleItem(qIdx) {
    const currentLesson = allLessonBlanks[currentLessonIndex];
    const qItem = currentLesson.questions[qIdx];
    if (!qItem || answeredQuestions[qIdx] || heartsRemaining <= 0) return;

    const rawInput = draftInputs[qIdx] ?? "";
    const normalizedUser = normalizeAnswer(rawInput);
    if (!normalizedUser) return;

    const accepted = (qItem.answers || []).map((ans) => normalizeAnswer(ans));
    const isCorrect = accepted.includes(normalizedUser);

    answeredQuestions[qIdx] = {
        userAnswer: rawInput.trim(),
        isCorrect
    };

    if (!isCorrect) {
        lastLostHeartIndex = heartsRemaining - 1;
        heartsRemaining = Math.max(0, heartsRemaining - 1);
        renderHearts();
    }

    updateScoreDisplay();
    renderLessonBlanks();

    if (heartsRemaining <= 0) {
        lockAllQuestionsOutOfHearts();
    }
}

function renderLessonBlanks() {
    const currentLesson = allLessonBlanks[currentLessonIndex];
    const questions = currentLesson.questions || [];

    quizTopicLabel.textContent = currentLesson.topicLabel;
    quizTitle.textContent = `${currentLesson.topicTitle} — Fill in the Blank`;
    if (quizSubtitle) {
        quizSubtitle.textContent = `Type the missing HTML tag, attribute, or value in each blank. Each wrong answer costs 1 heart (${MAX_HEARTS} hearts total).`;
    }
    quizResultSummary.style.display = "none";
    quizResultSummary.className = "quiz-result-summary";

    renderHearts();
    updateScoreDisplay();
    quizQuestionsContainer.innerHTML = "";

    questions.forEach((qItem, qIdx) => {
        const card = document.createElement("div");
        card.className = "question-card";

        const qTitle = document.createElement("div");
        qTitle.className = "question-text";
        qTitle.textContent = `${qIdx + 1}. ${qItem.q}`;
        card.appendChild(qTitle);

        if (qItem.code) {
            const pre = document.createElement("pre");
            pre.className = "code-snippet-box";
            const codeEl = document.createElement("code");
            codeEl.textContent = qItem.code;
            pre.appendChild(codeEl);
            card.appendChild(pre);
        }

        const existingAnswer = answeredQuestions[qIdx];
        const row = document.createElement("div");
        row.className = "blank-input-row";

        const input = document.createElement("input");
        input.type = "text";
        input.className = "blank-input";
        input.placeholder = qItem.placeholder || "Type your answer...";
        input.value = existingAnswer ? existingAnswer.userAnswer : (draftInputs[qIdx] ?? "");
        input.disabled = Boolean(existingAnswer) || heartsRemaining <= 0;

        if (existingAnswer) {
            input.classList.add(existingAnswer.isCorrect ? "is-correct" : "is-wrong");
        }

        input.addEventListener("input", (e) => {
            draftInputs[qIdx] = e.target.value;
        });

        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                checkSingleItem(qIdx);
            }
        });

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "btn-check-item";
        checkBtn.textContent = existingAnswer ? (existingAnswer.isCorrect ? "Checked ✓" : "Checked ✕") : "Check";
        checkBtn.disabled = Boolean(existingAnswer) || heartsRemaining <= 0;
        checkBtn.addEventListener("click", () => checkSingleItem(qIdx));

        row.appendChild(input);
        row.appendChild(checkBtn);
        card.appendChild(row);

        if (existingAnswer) {
            const note = document.createElement("div");
            note.className = `question-note ${existingAnswer.isCorrect ? "ok" : "err"}`;
            const expected = qItem.displayAnswer ?? (qItem.answers?.[0] || "");
            const tip = qItem.explanation ? ` — ${qItem.explanation}` : "";
            note.textContent = existingAnswer.isCorrect
                ? `Correct! Answer: ${expected}${tip}`
                : `Incorrect (-1 heart). Expected answer: ${expected}${tip}`;
            card.appendChild(note);
        }

        quizQuestionsContainer.appendChild(card);
    });

    if (heartsRemaining <= 0) {
        lockAllQuestionsOutOfHearts();
    }
}

submitQuizBtn?.addEventListener("click", () => {
    const currentLesson = allLessonBlanks[currentLessonIndex];
    const total = currentLesson.questions.length;

    // I-check din kung may naka-type sa input na hindi pa na-check
    if (heartsRemaining > 0) {
        currentLesson.questions.forEach((_, idx) => {
            if (!answeredQuestions[idx] && normalizeAnswer(draftInputs[idx])) {
                checkSingleItem(idx);
            }
        });
    }

    const answeredCount = Object.keys(answeredQuestions).length;
    const correctCount = Object.values(answeredQuestions).filter((item) => item.isCorrect).length;

    quizResultSummary.style.display = "block";
    if (heartsRemaining <= 0) {
        quizResultSummary.className = "quiz-result-summary err";
        quizResultSummary.textContent = `Out of hearts! Score: ${correctCount} / ${total}. Click Reset / Try Again to restart.`;
        return;
    }

    if (answeredCount < total) {
        quizResultSummary.className = "quiz-result-summary err";
        quizResultSummary.textContent = `You checked ${answeredCount} of ${total} items. Please fill in and check all items before submitting.`;
        return;
    }

    unlockNextLesson(currentLessonIndex);
    renderSidebar();

    const hasNextLesson = currentLessonIndex + 1 < allLessonBlanks.length;
    quizResultSummary.className = "quiz-result-summary ok";
    quizResultSummary.innerHTML = `
        Completed Lesson ${currentLesson.lessonNumber} (${escapeHTML(currentLesson.topicTitle)}) Fill in the Blank!
        Final Score: <strong>${correctCount} / ${total}</strong> (${heartsRemaining} heart(s) remaining).
        ${hasNextLesson ? `<br><button type="button" id="nextLessonBtn" class="btn-submit-quiz" style="margin-top: 10px;">Proceed to Lesson ${currentLessonIndex + 2} &rarr;</button>` : "<br>Congratulations! You unlocked and finished all 23 HTML fill-in-the-blank lessons!"}
    `;

    document.getElementById("nextLessonBtn")?.addEventListener("click", () => {
        selectLesson(currentLessonIndex + 1);
    });
});

retryQuizBtn?.addEventListener("click", () => {
    heartsRemaining = MAX_HEARTS;
    answeredQuestions = {};
    draftInputs = {};
    lastLostHeartIndex = -1;
    renderLessonBlanks();
});

function selectLesson(index) {
    const unlockedLimit = getHighestUnlockedIndex();
    if (index > unlockedLimit) return;

    currentLessonIndex = Math.max(0, Math.min(index, allLessonBlanks.length - 1));
    heartsRemaining = MAX_HEARTS;
    answeredQuestions = {};
    draftInputs = {};
    lastLostHeartIndex = -1;

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lesson", String(currentLessonIndex + 1));
    window.history.replaceState({}, "", nextUrl);

    syncModeLinks();
    renderSidebar();
    renderLessonBlanks();
}

selectLesson(currentLessonIndex);