const htmlIdentifyChallenges = [
    {
        topicLabel: "TOPIC 1 ERROR CHALLENGE",
        topicTitle: "First Introduction to HTML",
        challenges: [
            {
                q: "What is wrong with this HTML5 doctype declaration?",
                code: "<!DOCTYPE html5>",
                options: {
                    A: "In HTML5, the declaration should be <!DOCTYPE html> without '5'.",
                    B: "DOCTYPE declarations must be written in lowercase only.",
                    C: "<!DOCTYPE> needs a closing tag </DOCTYPE>."
                },
                answer: "A",
                explanation: "The standard HTML5 doctype is simply <!DOCTYPE html>."
            },
            {
                q: "Spot the error in this basic document structure:",
                code: "<html>\n  <title>My Page</title>\n  <body>Hello World</body>\n</html>",
                options: {
                    A: "<body> cannot contain text directly.",
                    B: "<title> should be inside a <head> element, not directly inside <html>.",
                    C: "<html> does not need a closing tag."
                },
                answer: "B",
                explanation: "Metadata like <title> belongs inside <head>, while visible page content goes inside <body>."
            },
            {
                q: "Identify the mistake in the root element closing tag:",
                code: "<!DOCTYPE html>\n<html>\n  <head><title>Test</title></head>\n  <body>Content</body>\n<html>",
                options: {
                    A: "The final <html> is missing a slash and should be </html>.",
                    B: "<head> must come after <body>.",
                    C: "<!DOCTYPE html> goes at the bottom of the file."
                },
                answer: "A",
                explanation: "Close the root HTML element with </html>."
            },
            {
                q: "What is wrong with where the visible heading is placed?",
                code: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>Home</title>\n    <h1>Welcome!</h1>\n  </head>\n  <body></body>\n</html>",
                options: {
                    A: "Visible page content like <h1> belongs inside <body>, not <head>.",
                    B: "<title> cannot be inside <head>.",
                    C: "<h1> cannot contain an exclamation mark."
                },
                answer: "A",
                explanation: "Everything rendered visibly on the main page canvas belongs inside <body>."
            },
            {
                q: "Spot the file extension mistake when saving a webpage:",
                code: "index.htlm",
                options: {
                    A: "The extension is misspelled (.htlm); it should be .html (or .htm).",
                    B: "HTML files must end with .css.",
                    C: "index cannot be used as a filename."
                },
                answer: "A",
                explanation: "Save HTML documents with the .html file extension."
            }
        ]
    },
    {
        topicLabel: "TOPIC 2 ERROR CHALLENGE",
        topicTitle: "HTML Elements",
        challenges: [
            {
                q: "Identify the closing tag mistake in this paragraph element:",
                code: "<p>Welcome to WebLearn<p>",
                options: {
                    A: "The closing tag is missing a forward slash (</p>).",
                    B: "<p> is an empty tag and cannot wrap text.",
                    C: "Paragraphs must use <pg> instead of <p>."
                },
                answer: "A",
                explanation: "Closing tags use a slash before the tag name: </p>."
            },
            {
                q: "What is wrong with how <br> is used here?",
                code: "<br>Line break text</br>",
                options: {
                    A: "<br> is a void/empty element and should not have a closing </br> tag.",
                    B: "<br> requires a src attribute.",
                    C: "<br> cannot be placed inside HTML."
                },
                answer: "A",
                explanation: "<br> inserts a single line break and is an empty element—it does not wrap content."
            },
            {
                q: "Spot the error with this horizontal rule tag:",
                code: "<hr>Divider</hr>",
                options: {
                    A: "<hr> is a void element and should not have text content or a closing </hr> tag.",
                    B: "<hr> must be written as <horizontal>.",
                    C: "<hr> can only go inside <head>."
                },
                answer: "A",
                explanation: "<hr> represents a thematic break/horizontal line and has no closing tag."
            },
            {
                q: "Find the nesting mistake in these elements:",
                code: "<div><p>Hello World</div></p>",
                options: {
                    A: "Improper nesting: <p> was opened inside <div>, so </p> must close before </div>.",
                    B: "<p> cannot be placed inside <div>.",
                    C: "<div> does not need a closing tag."
                },
                answer: "A",
                explanation: "HTML elements must close in reverse order of how they were opened: <div><p>Hello World</p></div>."
            },
            {
                q: "Identify the invalid tag name for a generic container:",
                code: "<container>Main Content</container>",
                options: {
                    A: "<container> is not a standard HTML element; use <div> or <section> instead.",
                    B: "Containers cannot hold plain text.",
                    C: "Closing tags do not use angle brackets."
                },
                answer: "A",
                explanation: "Use standard HTML elements like <div> for generic block containers."
            }
        ]
    },
    {
        topicLabel: "TOPIC 3 ERROR CHALLENGE",
        topicTitle: "HTML Attributes",
        challenges: [
            {
                q: "Find the error in this image tag:",
                code: "<img href=\"logo.png\" alt=\"WebLearn Logo\">",
                options: {
                    A: "Images use src for the image path, not href.",
                    B: "The alt attribute cannot have spaces.",
                    C: "<img> must have a closing </img> tag."
                },
                answer: "A",
                explanation: "Use src=\"...\" to specify an image source; href is for links."
            },
            {
                q: "Spot the placement error in this element:",
                code: "<p>Hello</p style=\"color: blue;\">",
                options: {
                    A: "Attributes like style belong in the opening tag (<p style=\"...\">), not the closing tag.",
                    B: "The color value must be uppercase.",
                    C: "style only works on <h1>."
                },
                answer: "A",
                explanation: "HTML attributes are always placed inside the opening tag."
            },
            {
                q: "What is wrong with the link destination attribute here?",
                code: "<a src=\"about.html\">About Us</a>",
                options: {
                    A: "Anchor links use href, not src.",
                    B: "<a> cannot link to local .html files.",
                    C: "<a> needs a closing </href> tag."
                },
                answer: "A",
                explanation: "Use <a href=\"about.html\">About Us</a>."
            },
            {
                q: "Identify the mistake in this attribute syntax:",
                code: "<p title \"Tooltip text\">Hover me</p>",
                options: {
                    A: "Missing equals sign (=) between the attribute name and its value (title=\"Tooltip text\").",
                    B: "title cannot be used on <p>.",
                    C: "Tooltip text cannot contain spaces."
                },
                answer: "A",
                explanation: "Write attributes in name=\"value\" format."
            },
            {
                q: "Spot the error in this image's alternative text attribute:",
                code: "<img src=\"cat.jpg\" alternative=\"Cute cat\">",
                options: {
                    A: "The standard attribute name is alt, not alternative.",
                    B: "alt must come before src.",
                    C: "Images cannot use .jpg files."
                },
                answer: "A",
                explanation: "Use alt=\"Cute cat\" for image alternative text."
            }
        ]
    },
    {
        topicLabel: "TOPIC 4 ERROR CHALLENGE",
        topicTitle: "HTML Values",
        challenges: [
            {
                q: "What is wrong with this attribute-value syntax?",
                code: "<a href: \"https://example.com\">Example</a>",
                options: {
                    A: "An equals sign (=) separates an attribute from its value, not a colon (:).",
                    B: "URLs cannot start with https://.",
                    C: "<a> cannot hold text inside."
                },
                answer: "A",
                explanation: "Use href=\"https://example.com\" with an equals sign (=)."
            },
            {
                q: "Spot the unclosed quote bug in this attribute value:",
                code: "<img src=\"banner.jpg alt=\"Banner\">",
                options: {
                    A: "The closing quotation mark after banner.jpg is missing.",
                    B: "Attribute values should use square brackets [ ].",
                    C: "alt cannot be used on the same line as src."
                },
                answer: "A",
                explanation: "Close every attribute value properly: src=\"banner.jpg\" alt=\"Banner\"."
            },
            {
                q: "Identify the error when an unquoted value contains a space:",
                code: "<p title=Hello World>Welcome</p>",
                options: {
                    A: "Values with spaces must be wrapped in quotes (title=\"Hello World\"), otherwise 'World' is treated as a separate attribute.",
                    B: "title values can only be one word long.",
                    C: "<p> does not support attributes."
                },
                answer: "A",
                explanation: "Enclose attribute values in quotes: title=\"Hello World\"."
            },
            {
                q: "What is wrong with how quotes are mixed here?",
                code: "<a href=\"https://example.com'>Visit</a>",
                options: {
                    A: "Mismatched quotes: it opens with a double quote (\") and closes with a single quote (').",
                    B: "Single quotes are never allowed in HTML.",
                    C: "https://example.com is not a valid value."
                },
                answer: "A",
                explanation: "Use matching opening and closing quotes: either \"...\" or '...'."
            },
            {
                q: "Spot the error in this width attribute value:",
                code: "<img src=\"pic.png\" width={200}>",
                options: {
                    A: "In plain HTML, attribute values use quotes (width=\"200\"), not curly braces { }.",
                    B: "width cannot accept numbers.",
                    C: "width must be placed inside <body>."
                },
                answer: "A",
                explanation: "Use quotation marks in standard HTML: width=\"200\"."
            }
        ]
    },
    {
        topicLabel: "TOPIC 5 ERROR CHALLENGE",
        topicTitle: "HTML Buttons",
        challenges: [
            {
                q: "Spot the error in this button element:",
                code: "<button type=\"submit\">Send</buton>",
                options: {
                    A: "Typo in the closing tag: </buton> should be </button>.",
                    B: "type=\"submit\" is invalid on <button>.",
                    C: "Buttons cannot contain text."
                },
                answer: "A",
                explanation: "The closing tag is misspelled as </buton>; it should be </button>."
            },
            {
                q: "What is wrong with this disabled button attribute?",
                code: "<button disabled=\"false\">Click</button>",
                options: {
                    A: "In HTML, disabled is a boolean attribute—its presence disables the button even if set to \"false\".",
                    B: "disabled must be placed inside <p>.",
                    C: "Buttons cannot be disabled."
                },
                answer: "A",
                explanation: "Omit the disabled attribute completely if you want the button enabled."
            },
            {
                q: "Identify the mistake in this input-based button:",
                code: "<input type=\"button\">Submit</input>",
                options: {
                    A: "<input> is a void element (no </input>); button text goes in the value attribute (value=\"Submit\").",
                    B: "type=\"button\" does not exist.",
                    C: "Inputs cannot be buttons."
                },
                answer: "A",
                explanation: "Use <input type=\"button\" value=\"Submit\"> or <button type=\"button\">Submit</button>."
            },
            {
                q: "Spot the invalid tag used to make a clickable button:",
                code: "<click type=\"button\">Start</click>",
                options: {
                    A: "<click> is not an HTML tag; use <button> instead.",
                    B: "type=\"button\" must be uppercase.",
                    C: "Buttons cannot contain the word Start."
                },
                answer: "A",
                explanation: "Use <button type=\"button\">Start</button>."
            },
            {
                q: "What is wrong with this form reset button type?",
                code: "<button type=\"clear\">Reset Form</button>",
                options: {
                    A: "The standard HTML button type to clear form fields is \"reset\", not \"clear\".",
                    B: "<button> cannot be used inside a <form>.",
                    C: "Reset buttons cannot have labels."
                },
                answer: "A",
                explanation: "Use type=\"reset\" to reset form inputs to their initial values."
            }
        ]
    },
    {
        topicLabel: "TOPIC 6 ERROR CHALLENGE",
        topicTitle: "HTML Headings (<h1> to <h6>)",
        challenges: [
            {
                q: "Identify the tag error in this heading:",
                code: "<h7>Smallest Heading</h7>",
                options: {
                    A: "HTML headings only go from <h1> to <h6>; <h7> is not a standard heading tag.",
                    B: "Headings cannot have more than two words.",
                    C: "<h7> must be self-closing."
                },
                answer: "A",
                explanation: "Valid HTML heading tags range from <h1> (largest) to <h6> (smallest)."
            },
            {
                q: "Spot the mismatched heading tags:",
                code: "<h1>Chapter 1</h2>",
                options: {
                    A: "Opening tag <h1> does not match closing tag </h2>.",
                    B: "<h1> cannot contain numbers.",
                    C: "Headings do not need closing tags."
                },
                answer: "A",
                explanation: "Match the heading level on both ends: <h1>Chapter 1</h1>."
            },
            {
                q: "What is wrong with using <head> for a page title banner?",
                code: "<body>\n  <head>Welcome to My Blog</head>\n</body>",
                options: {
                    A: "<head> is for document metadata, not a visible heading—use <h1> inside <body>.",
                    B: "<body> cannot contain headings.",
                    C: "<head> needs a type attribute."
                },
                answer: "A",
                explanation: "Use <h1>...</h1> for main visible headings inside <body>."
            },
            {
                q: "Identify the closing tag syntax mistake:",
                code: "<h3>Subtopic<h3/>",
                options: {
                    A: "The slash in a closing tag goes before the tag name (</h3>), not at the end.",
                    B: "<h3> is not a valid heading tag.",
                    C: "Subtopics must use <p>."
                },
                answer: "A",
                explanation: "Write closing tags as </h3>."
            },
            {
                q: "Spot the invalid zero-level heading tag:",
                code: "<h0>Main Title</h0>",
                options: {
                    A: "Heading levels start at <h1>, not <h0>.",
                    B: "Main titles must be inside <title> only.",
                    C: "<h0> requires a style attribute."
                },
                answer: "A",
                explanation: "The top-level heading in HTML is <h1>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 7 ERROR CHALLENGE",
        topicTitle: "Emphasis & Italics (<em> & <i>)",
        challenges: [
            {
                q: "Find the mistake in this emphasized text:",
                code: "<p>Please read <em>carefully</i>.</p>",
                options: {
                    A: "Mismatched tags: an <em> opening tag should be closed with </em>, not </i>.",
                    B: "<em> cannot be used inside <p>.",
                    C: "Italic text requires a closing </p> before the period."
                },
                answer: "A",
                explanation: "Close <em> with </em>."
            },
            {
                q: "Spot the non-standard tag used for italics:",
                code: "<p>The ship <italic>Titanic</italic> sank in 1912.</p>",
                options: {
                    A: "<italic> is not a standard HTML tag; use <i> or <em>.",
                    B: "Proper nouns cannot be italicized.",
                    C: "<i> must be placed outside <p>."
                },
                answer: "A",
                explanation: "Use <i>Titanic</i> (or <em> depending on context) instead of <italic>."
            },
            {
                q: "Identify the unclosed emphasis tag:",
                code: "<p>You <em>must submit today.</p>",
                options: {
                    A: "The <em> tag was never closed with </em>.",
                    B: "<em> is a self-closing tag.",
                    C: "<p> cannot contain inline formatting."
                },
                answer: "A",
                explanation: "Close the emphasized word: <p>You <em>must</em> submit today.</p>."
            },
            {
                q: "What is wrong with how <i> is closed here?",
                code: "<p><i>Bon voyage<i></p>",
                options: {
                    A: "The second <i> is missing a slash and should be </i>.",
                    B: "Foreign phrases cannot use <i>.",
                    C: "<i> needs a lang attribute to work."
                },
                answer: "A",
                explanation: "Close italic text with </i>."
            },
            {
                q: "Spot the overlapping tag order error:",
                code: "<p><em>Important</p></em>",
                options: {
                    A: "</em> is closed outside </p>; close </em> before </p>.",
                    B: "<em> cannot wrap a single word.",
                    C: "<p> should be closed before text starts."
                },
                answer: "A",
                explanation: "Properly nest tags: <p><em>Important</em></p>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 8 ERROR CHALLENGE",
        topicTitle: "Strong Importance & Bold (<strong> & <b>)",
        challenges: [
            {
                q: "Spot the tag mistake in this bold/strong snippet:",
                code: "<p><strong>Important Notice<b></p>",
                options: {
                    A: "<strong> is closed with <b> instead of </strong>.",
                    B: "<strong> cannot contain spaces.",
                    C: "<b> cannot appear inside <p>."
                },
                answer: "A",
                explanation: "Close <strong> with </strong>."
            },
            {
                q: "Identify the non-standard tag used for bold text:",
                code: "<p><bold>Chapter Summary</bold></p>",
                options: {
                    A: "<bold> is not a valid HTML tag; use <b> or <strong>.",
                    B: "Bold tags can only be used in <h1>.",
                    C: "<b> does not need a closing tag."
                },
                answer: "A",
                explanation: "Use <b> or <strong> in HTML."
            },
            {
                q: "What is wrong with how <b> is closed here?",
                code: "<p><b>Note:<b/> Read the instructions.</p>",
                options: {
                    A: "The closing tag has the slash in the wrong place (<b/> instead of </b>).",
                    B: "<b> cannot be at the start of a paragraph.",
                    C: "Colons are not allowed inside <b>."
                },
                answer: "A",
                explanation: "Write the closing tag as </b>."
            },
            {
                q: "Spot the missing closing tag on <strong>:",
                code: "<p><strong>Warning: Hot surface.</p>",
                options: {
                    A: "<strong> is missing its closing </strong> tag.",
                    B: "<strong> is an empty element.",
                    C: "Warnings must use <i>."
                },
                answer: "A",
                explanation: "Close <strong>: <p><strong>Warning:</strong> Hot surface.</p>."
            },
            {
                q: "Identify the crossed nesting error:",
                code: "<b><strong>Alert</b></strong>",
                options: {
                    A: "<strong> was opened inside <b>, so </strong> must close before </b>.",
                    B: "<strong> and <b> can never be used in the same document.",
                    C: "Alert must be lowercase."
                },
                answer: "A",
                explanation: "Close inner tags first: <b><strong>Alert</strong></b>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 9 ERROR CHALLENGE",
        topicTitle: "Underlines & Highlights (<u> & <mark>)",
        challenges: [
            {
                q: "What is wrong with this highlighted keyword snippet?",
                code: "<p>Search term: <highlight>HTML</highlight></p>",
                options: {
                    A: "There is no standard <highlight> tag in HTML; use <mark> instead.",
                    B: "<p> cannot contain inline tags.",
                    C: "Text inside <highlight> must be all caps."
                },
                answer: "A",
                explanation: "Use <mark> to highlight relevant or matched text in HTML."
            },
            {
                q: "Spot the non-standard tag used for underlining:",
                code: "<p>Check the <underline>spelling</underline> here.</p>",
                options: {
                    A: "<underline> is not an HTML tag; use <u> instead.",
                    B: "<u> requires a color attribute.",
                    C: "Underlining only works inside <a>."
                },
                answer: "A",
                explanation: "Use <u>spelling</u> for unarticulated underline annotations."
            },
            {
                q: "Identify the closing tag mistake on <mark>:",
                code: "<p>Results for <mark>CSS<mark> tutorials.</p>",
                options: {
                    A: "The second <mark> is missing a slash and should be </mark>.",
                    B: "<mark> is a self-closing tag.",
                    C: "<mark> cannot be used mid-sentence."
                },
                answer: "A",
                explanation: "Close <mark> with </mark>."
            },
            {
                q: "What is wrong with how <u> is closed here?",
                code: "<p><u>Mispeled</u> word</p>",
                options: {
                    A: "Nothing is wrong—<u>Mispeled</u> is valid HTML for marking a spelling annotation.",
                    B: "<u> must be closed with </underline>.",
                    C: "<u> cannot appear at the beginning of <p>."
                },
                answer: "A",
                explanation: "This snippet is valid! Annotating spelling errors is one of the intended uses of <u>."
            },
            {
                q: "Spot the mismatched tags:",
                code: "<p><mark>Key point</u></p>",
                options: {
                    A: "<mark> is closed with </u> instead of </mark>.",
                    B: "<mark> cannot wrap two words.",
                    C: "<u> must always wrap <mark>."
                },
                answer: "A",
                explanation: "Close <mark> with </mark>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 10 ERROR CHALLENGE",
        topicTitle: "Code, Keys & Output (<code>, <kbd>, <samp>)",
        challenges: [
            {
                q: "Identify the wrong tag for keyboard input here:",
                code: "<p>Press <key>Enter</key> to continue.</p>",
                options: {
                    A: "Keyboard input in HTML uses <kbd>, not <key>.",
                    B: "<kbd> must be inside a <form>.",
                    C: "Enter cannot be written inside a tag."
                },
                answer: "A",
                explanation: "Use <kbd>Enter</kbd> to represent user keyboard input."
            },
            {
                q: "Spot the invalid tag used for sample program output:",
                code: "<p>System message: <output-sample>File saved.</output-sample></p>",
                options: {
                    A: "Sample output from a program uses <samp>, not <output-sample>.",
                    B: "<samp> cannot contain periods.",
                    C: "<samp> must be inside <head>."
                },
                answer: "A",
                explanation: "Use <samp>File saved.</samp> for sample output from a computer program."
            },
            {
                q: "What is wrong with this inline code snippet?",
                code: "<p>Use the <code>alert()<code> function.</p>",
                options: {
                    A: "The closing tag is missing a slash and should be </code>.",
                    B: "<code> cannot contain parentheses ().",
                    C: "<code> must be written in uppercase."
                },
                answer: "A",
                explanation: "Close inline code snippets with </code>."
            },
            {
                q: "Identify the mismatched tags:",
                code: "<p>Press <kbd>Ctrl</code> + <kbd>S</kbd></p>",
                options: {
                    A: "The first <kbd> is closed with </code> instead of </kbd>.",
                    B: "Two <kbd> tags cannot appear in one paragraph.",
                    C: "+ must be inside <kbd>."
                },
                answer: "A",
                explanation: "Match <kbd> with </kbd>: <kbd>Ctrl</kbd>."
            },
            {
                q: "Spot the tag error when displaying sample terminal output:",
                code: "<p>Console printed: <samp>Error 404</samp>",
                options: {
                    A: "The outer <p> tag is missing its closing </p> tag.",
                    B: "<samp> cannot hold numbers.",
                    C: "<samp> should be closed with </sample>."
                },
                answer: "A",
                explanation: "Close the paragraph element with </p>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 11 ERROR CHALLENGE",
        topicTitle: "Subscript, Superscript, Quotes & Fine Print",
        challenges: [
            {
                q: "Spot the error in this chemical formula for water:",
                code: "<p>H<sup>2</sup>O</p>",
                options: {
                    A: "The '2' in H2O should be subscript (<sub>2</sub>), not superscript (<sup>2</sup>).",
                    B: "Chemical formulas cannot use numbers.",
                    C: "<p> cannot contain <sup>."
                },
                answer: "A",
                explanation: "Subscript (<sub>) lowers text below the baseline: H<sub>2</sub>O."
            },
            {
                q: "Identify the error in this math exponent:",
                code: "<p>Area = r<sub>2</sub></p>",
                options: {
                    A: "Exponents go above the baseline using superscript (<sup>2</sup>), not subscript (<sub>2</sub>).",
                    B: "Math formulas cannot use <p>.",
                    C: "<sup> requires a math attribute."
                },
                answer: "A",
                explanation: "Use <sup>2</sup> for squared exponents."
            },
            {
                q: "What is wrong with this inline quote tag?",
                code: "<p>She said, <quote>Keep coding!</quote></p>",
                options: {
                    A: "Short inline quotations use <q>, not <quote>.",
                    B: "<q> cannot contain exclamation marks.",
                    C: "Quotes must be placed inside <head>."
                },
                answer: "A",
                explanation: "Use <q>Keep coding!</q> for short inline quotations."
            },
            {
                q: "Spot the non-standard tag used for fine print/disclaimers:",
                code: "<fineprint>*Terms and conditions apply.</fineprint>",
                options: {
                    A: "Fine print and side comments use <small>, not <fineprint>.",
                    B: "Disclaimers cannot start with an asterisk (*).",
                    C: "<small> does not need a closing tag."
                },
                answer: "A",
                explanation: "Use <small>*Terms and conditions apply.</small>."
            },
            {
                q: "Identify the closing tag mistake on <sub>:",
                code: "<p>CO<sub>2</sup> is carbon dioxide.</p>",
                options: {
                    A: "Nothing is wrong—CO<sub>2</sub> properly uses subscript.",
                    B: "<sub> must be closed with </subscript>.",
                    C: "<sub> can only be used at the end of a sentence."
                },
                answer: "A",
                explanation: "This is valid HTML! CO<sub>2</sub> renders the 2 below the baseline."
            }
        ]
    },
    {
        topicLabel: "TOPIC 12 ERROR CHALLENGE",
        topicTitle: "HTML Links",
        challenges: [
            {
                q: "What is wrong with this hyperlink?",
                code: "<a url=\"https://weblearn.example\">Visit WebLearn</a>",
                options: {
                    A: "Hyperlinks use the href attribute for the destination URL, not url.",
                    B: "<a> tags cannot have text between opening and closing tags.",
                    C: "Links must use <link> instead of <a>."
                },
                answer: "A",
                explanation: "Use <a href=\"https://weblearn.example\">Visit WebLearn</a>."
            },
            {
                q: "Spot the error in opening a link in a new tab:",
                code: "<a href=\"https://google.com\" target=\"blank\">Google</a>",
                options: {
                    A: "The target value to open a new tab requires a leading underscore: target=\"_blank\".",
                    B: "target must be placed inside </a>.",
                    C: "Google cannot be opened in a new tab."
                },
                answer: "A",
                explanation: "Use target=\"_blank\" with an underscore."
            },
            {
                q: "Identify the mistake in this email link:",
                code: "<a href=\"email:student@weblearn.edu\">Email Us</a>",
                options: {
                    A: "Email links use the mailto: scheme (href=\"mailto:student@weblearn.edu\"), not email:.",
                    B: "<a> cannot link to email addresses.",
                    C: "@ symbols are forbidden in href."
                },
                answer: "A",
                explanation: "Prefix email addresses with mailto: inside href."
            },
            {
                q: "What is wrong with using <link> as a clickable text button?",
                code: "<link href=\"courses.html\">Go to Courses</link>",
                options: {
                    A: "<link> is a void metadata element for <head>; clickable links use <a>...</a>.",
                    B: "href cannot point to courses.html.",
                    C: "<link> must be inside <p>."
                },
                answer: "A",
                explanation: "Use <a href=\"courses.html\">Go to Courses</a> for clickable links."
            },
            {
                q: "Spot the missing closing tag in this link:",
                code: "<p>Read more on <a href=\"docs.html\">our docs page.</p>",
                options: {
                    A: "The <a> element is never closed with </a>.",
                    B: "<a> cannot be placed inside <p>.",
                    C: "href must start with https://."
                },
                answer: "A",
                explanation: "Close the anchor tag: <a href=\"docs.html\">our docs page</a>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 13 ERROR CHALLENGE",
        topicTitle: "HTML List",
        challenges: [
            {
                q: "Identify the structural error in this list:",
                code: "<ul>\n  <p>Apple</p>\n  <p>Banana</p>\n</ul>",
                options: {
                    A: "List items inside <ul> should use <li> tags rather than <p> tags.",
                    B: "<ul> cannot have more than one item.",
                    C: "<ul> must be written as <list>."
                },
                answer: "A",
                explanation: "Direct children of <ul> or <ol> should be <li> elements."
            },
            {
                q: "Spot the invalid tag used for an ordered list:",
                code: "<ordered>\n  <li>Step 1</li>\n  <li>Step 2</li>\n</ordered>",
                options: {
                    A: "Ordered lists use <ol>, not <ordered>.",
                    B: "<li> cannot contain numbers.",
                    C: "Ordered lists do not need closing tags."
                },
                answer: "A",
                explanation: "Use <ol>...</ol> for numbered/ordered lists."
            },
            {
                q: "What is wrong with how list items are closed here?",
                code: "<ul>\n  <li>HTML<li>\n  <li>CSS</li>\n</ul>",
                options: {
                    A: "The first <li> is closed with <li> instead of </li>.",
                    B: "<ul> can only hold one <li>.",
                    C: "CSS must come before HTML."
                },
                answer: "A",
                explanation: "Close every list item with </li>."
            },
            {
                q: "Identify the tag error in this description list:",
                code: "<dl>\n  <dt>HTML</dt>\n  <desc>Markup language for the web</desc>\n</dl>",
                options: {
                    A: "Description details in a <dl> use <dd>, not <desc>.",
                    B: "<dt> cannot be inside <dl>.",
                    C: "<dl> requires a type attribute."
                },
                answer: "A",
                explanation: "Use <dt> for the term and <dd> for its description."
            },
            {
                q: "Spot the mismatched list container tags:",
                code: "<ol>\n  <li>Wake up</li>\n  <li>Code</li>\n</ul>",
                options: {
                    A: "An <ol> opening tag must be closed with </ol>, not </ul>.",
                    B: "<li> cannot be used inside <ol>.",
                    C: "<ol> must contain <dt>."
                },
                answer: "A",
                explanation: "Match <ol> with </ol>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 14 ERROR CHALLENGE",
        topicTitle: "HTML Tables",
        challenges: [
            {
                q: "Spot the error in this table row:",
                code: "<table>\n  <tr>\n    <th>Name</th>\n    <td>Juan</<th>\n  </tr>\n</table>",
                options: {
                    A: "<td> is closed with </<th> instead of </td>.",
                    B: "<th> and <td> cannot be in the same <tr>.",
                    C: "<table> does not need <tr>."
                },
                answer: "A",
                explanation: "Close <td> with </td>."
            },
            {
                q: "Identify the missing row wrapper in this table:",
                code: "<table>\n  <td>Cell 1</td>\n  <td>Cell 2</td>\n</table>",
                options: {
                    A: "Table cells (<td>) should be placed inside a table row (<tr>).",
                    B: "<td> cannot contain spaces.",
                    C: "<table> must use <li> for rows."
                },
                answer: "A",
                explanation: "Wrap cells in <tr>...</tr> inside <table>."
            },
            {
                q: "What is wrong with the column-spanning attribute name here?",
                code: "<tr>\n  <th spancol=\"2\">Full Name</th>\n</tr>",
                options: {
                    A: "The attribute to span multiple columns is colspan, not spancol.",
                    B: "<th> cannot span columns.",
                    C: "colspan values must be letters."
                },
                answer: "A",
                explanation: "Use colspan=\"2\" to merge cells across two columns."
            },
            {
                q: "Spot the wrong tag used for a table caption:",
                code: "<table>\n  <figcaption>Student Grades</figcaption>\n  <tr><th>Name</th></tr>\n</table>",
                options: {
                    A: "Tables use <caption> for their title/caption, while <figcaption> is for <figure>.",
                    B: "Captions must go at the very bottom after </table>.",
                    C: "<table> cannot have a title."
                },
                answer: "A",
                explanation: "Use <caption>Student Grades</caption> right inside <table>."
            },
            {
                q: "Identify the invalid tag used for a table row:",
                code: "<table>\n  <row>\n    <td>Data</td>\n  </row>\n</table>",
                options: {
                    A: "Table rows use <tr>, not <row>.",
                    B: "<td> must wrap <row>.",
                    C: "<table> does not need a closing tag."
                },
                answer: "A",
                explanation: "Use <tr> for table rows."
            }
        ]
    },
    {
        topicLabel: "TOPIC 15 ERROR CHALLENGE",
        topicTitle: "HTML Form",
        challenges: [
            {
                q: "What is wrong with this password input field?",
                code: "<form>\n  <input type=\"pass\" name=\"userPass\">\n</form>",
                options: {
                    A: "The standard password input type is \"password\", not \"pass\".",
                    B: "<input> needs a closing </input> tag.",
                    C: "name is not allowed on <input>."
                },
                answer: "A",
                explanation: "Use type=\"password\" so entered characters are masked."
            },
            {
                q: "Spot the invalid tag used for a multi-line comment box:",
                code: "<form>\n  <textbox rows=\"4\" cols=\"30\"></textbox>\n</form>",
                options: {
                    A: "Multi-line text inputs use <textarea>, not <textbox>.",
                    B: "rows and cols are invalid attributes.",
                    C: "Multi-line inputs must use <input type=\"multi\">."
                },
                answer: "A",
                explanation: "Use <textarea rows=\"4\" cols=\"30\"></textarea>."
            },
            {
                q: "Identify the mistake in this drop-down menu:",
                code: "<dropdown name=\"course\">\n  <option value=\"ict\">ICT</option>\n</dropdown>",
                options: {
                    A: "Drop-down lists use <select>, not <dropdown>.",
                    B: "<option> cannot have a value attribute.",
                    C: "<select> does not need a closing tag."
                },
                answer: "A",
                explanation: "Wrap <option> elements inside <select>...</select>."
            },
            {
                q: "What is wrong with this radio button group if only ONE choice should be selectable?",
                code: "<input type=\"radio\" name=\"gender1\" value=\"M\"> Male\n<input type=\"radio\" name=\"gender2\" value=\"F\"> Female",
                options: {
                    A: "Radio buttons in the same group must share the exact same name attribute (e.g., name=\"gender\") to be mutually exclusive.",
                    B: "Radio buttons must use type=\"checkbox\".",
                    C: "value cannot be a single letter."
                },
                answer: "A",
                explanation: "Give grouped radio inputs the same name so selecting one deselects the others."
            },
            {
                q: "Spot the wrong attribute name for making an input mandatory:",
                code: "<input type=\"email\" mandatory>",
                options: {
                    A: "The HTML attribute to make a field mandatory is required, not mandatory.",
                    B: "type=\"email\" is not a valid input type.",
                    C: "required must be set to \"yes\"."
                },
                answer: "A",
                explanation: "Add the required attribute (<input type=\"email\" required>)."
            }
        ]
    },
    {
        topicLabel: "TOPIC 16 ERROR CHALLENGE",
        topicTitle: "HTML Style",
        challenges: [
            {
                q: "Find the CSS property error in this inline style:",
                code: "<p style=\"text-color: red;\">Alert</p>",
                options: {
                    A: "The CSS property for text color is color, not text-color.",
                    B: "Inline styles cannot use semicolons.",
                    C: "red must be wrapped in parentheses."
                },
                answer: "A",
                explanation: "Use style=\"color: red;\" to set text color."
            },
            {
                q: "Spot the separator error between property and value in inline CSS:",
                code: "<h1 style=\"font-size=24px;\">Title</h1>",
                options: {
                    A: "CSS uses a colon (:) between property and value (font-size: 24px;), not an equals sign (=).",
                    B: "24px is not a valid font size.",
                    C: "style cannot be used on <h1>."
                },
                answer: "A",
                explanation: "Use property: value; syntax inside style=\"...\"."
            },
            {
                q: "Identify the missing semicolon separating two CSS declarations:",
                code: "<p style=\"color: navy background-color: yellow;\">Note</p>",
                options: {
                    A: "Multiple inline CSS declarations must be separated by a semicolon (color: navy; background-color: yellow;).",
                    B: "You can only put one CSS property in a style attribute.",
                    C: "yellow cannot be used as a background color."
                },
                answer: "A",
                explanation: "Separate each property-value pair with a semicolon (;)."
            },
            {
                q: "What is wrong with centering text using this property?",
                code: "<p style=\"align: center;\">Centered</p>",
                options: {
                    A: "The CSS property to center text is text-align: center;, not align: center;.",
                    B: "center must be written as middle.",
                    C: "<p> cannot be centered with CSS."
                },
                answer: "A",
                explanation: "Use style=\"text-align: center;\"."
            },
            {
                q: "Spot the property name mistake for setting background color:",
                code: "<div style=\"bg-color: #f1f5f9;\">Box</div>",
                options: {
                    A: "The standard CSS property is background-color (or background), not bg-color.",
                    B: "Hex colors cannot be used in inline styles.",
                    C: "<div> does not support background colors."
                },
                answer: "A",
                explanation: "Use background-color: #f1f5f9;."
            }
        ]
    },
    {
        topicLabel: "TOPIC 17 ERROR CHALLENGE",
        topicTitle: "HTML Image",
        challenges: [
            {
                q: "Spot the mistake in this image element:",
                code: "<image src=\"banner.png\" alt=\"Banner\">",
                options: {
                    A: "The standard HTML tag for images is <img>, not <image>.",
                    B: "alt cannot be used on images.",
                    C: "src must come after alt."
                },
                answer: "A",
                explanation: "Use <img src=\"banner.png\" alt=\"Banner\">."
            },
            {
                q: "Identify the unnecessary closing tag on this void element:",
                code: "<img src=\"logo.png\" alt=\"Logo\"></img>",
                options: {
                    A: "<img> is a void element and must not have a closing </img> tag.",
                    B: "<img> requires text between opening and closing tags.",
                    C: "logo.png must be wrapped in <p>."
                },
                answer: "A",
                explanation: "Write <img> as a single tag without </img>."
            },
            {
                q: "What is wrong with using <caption> inside <figure>?",
                code: "<figure>\n  <img src=\"chart.png\" alt=\"Sales chart\">\n  <caption>2026 Sales</caption>\n</figure>",
                options: {
                    A: "Inside <figure>, use <figcaption> for the caption rather than <caption> (which is for <table>).",
                    B: "<img> cannot be placed inside <figure>.",
                    C: "<figure> does not need a closing tag."
                },
                answer: "A",
                explanation: "Pair <figure> with <figcaption>2026 Sales</figcaption>."
            },
            {
                q: "Spot the error in setting image dimensions:",
                code: "<img src=\"photo.jpg\" alt=\"Photo\" wide=\"300\" tall=\"200\">",
                options: {
                    A: "The HTML dimension attributes are width and height, not wide and tall.",
                    B: "Image sizes cannot be numbers.",
                    C: "alt must be removed when setting width."
                },
                answer: "A",
                explanation: "Use width=\"300\" height=\"200\"."
            },
            {
                q: "Identify the mistake in this image source path:",
                code: "<img href=\"images/avatar.png\" alt=\"User Avatar\">",
                options: {
                    A: "Images use src=\"images/avatar.png\", not href.",
                    B: "Slashes (/) cannot be used in file paths.",
                    C: "alt cannot contain two words."
                },
                answer: "A",
                explanation: "Always use src for image file paths."
            }
        ]
    },
    {
        topicLabel: "TOPIC 18 ERROR CHALLENGE",
        topicTitle: "HTML Audio",
        challenges: [
            {
                q: "Identify what is missing so the user can play/pause the audio:",
                code: "<audio src=\"theme.mp3\"></audio>",
                options: {
                    A: "The controls attribute is missing, so browser playback controls won't be shown by default.",
                    B: ".mp3 files cannot be used in <audio>.",
                    C: "<audio> requires an alt attribute."
                },
                answer: "A",
                explanation: "Add controls (<audio src=\"theme.mp3\" controls></audio>) to show audio controls."
            },
            {
                q: "Spot the non-standard tag used to embed sound:",
                code: "<sound src=\"click.mp3\" controls></sound>",
                options: {
                    A: "HTML uses <audio> to embed sound, not <sound>.",
                    B: "controls cannot be used on sound files.",
                    C: "Audio tags are self-closing."
                },
                answer: "A",
                explanation: "Use <audio src=\"click.mp3\" controls></audio>."
            },
            {
                q: "What is wrong with the repeat attribute name here?",
                code: "<audio src=\"bgm.mp3\" controls repeat></audio>",
                options: {
                    A: "The HTML attribute to replay audio continuously is loop, not repeat.",
                    B: "controls and repeat cannot be used together.",
                    C: "Audio files cannot loop in HTML."
                },
                answer: "A",
                explanation: "Use the loop attribute (<audio src=\"bgm.mp3\" controls loop></audio>)."
            },
            {
                q: "Identify the error inside the <audio> element:",
                code: "<audio controls>\n  <src file=\"song.mp3\" type=\"audio/mpeg\">\n</audio>",
                options: {
                    A: "Child media sources use the <source src=\"song.mp3\" type=\"audio/mpeg\"> tag, not <src>.",
                    B: "<audio> cannot have child elements.",
                    C: "type=\"audio/mpeg\" is invalid."
                },
                answer: "A",
                explanation: "Use <source src=\"...\" type=\"...\"> inside <audio>."
            },
            {
                q: "Spot the attribute error for starting audio muted:",
                code: "<audio src=\"intro.mp3\" controls silent></audio>",
                options: {
                    A: "The standard boolean attribute to mute audio is muted, not silent.",
                    B: "Muted audio cannot have controls.",
                    C: "silent must be written as silent=\"true\"."
                },
                answer: "A",
                explanation: "Use the muted attribute."
            }
        ]
    },
    {
        topicLabel: "TOPIC 19 ERROR CHALLENGE",
        topicTitle: "HTML Video",
        challenges: [
            {
                q: "What is wrong with this video tag?",
                code: "<video src=\"intro.mp4\" controls></movie>",
                options: {
                    A: "A <video> opening tag must be closed with </video>, not </movie>.",
                    B: "controls cannot be used with src.",
                    C: ".mp4 is not supported in <video>."
                },
                answer: "A",
                explanation: "Close <video> with </video>."
            },
            {
                q: "Spot the wrong attribute name for the preview thumbnail image:",
                code: "<video src=\"lesson.mp4\" controls thumbnail=\"thumb.jpg\"></video>",
                options: {
                    A: "HTML <video> uses the poster attribute for its preview image, not thumbnail.",
                    B: "Preview images cannot be .jpg.",
                    C: "controls must come after poster."
                },
                answer: "A",
                explanation: "Use poster=\"thumb.jpg\" on <video>."
            },
            {
                q: "Identify the mistake in this video source URL attribute:",
                code: "<video href=\"tutorial.mp4\" width=\"640\" controls></video>",
                options: {
                    A: "<video> uses src for the video file path, not href.",
                    B: "width cannot be used on <video>.",
                    C: "<video> is an empty tag."
                },
                answer: "A",
                explanation: "Use src=\"tutorial.mp4\"."
            },
            {
                q: "What is wrong with the child source tag inside <video>?",
                code: "<video width=\"480\" controls>\n  <media src=\"clip.mp4\" type=\"video/mp4\">\n</video>",
                options: {
                    A: "Alternative media sources inside <video> use <source>, not <media>.",
                    B: "<video> cannot wrap child tags.",
                    C: "type=\"video/mp4\" is not valid."
                },
                answer: "A",
                explanation: "Use <source src=\"clip.mp4\" type=\"video/mp4\">."
            },
            {
                q: "Spot the attribute error for looping a video:",
                code: "<video src=\"looping-bg.mp4\" muted replay></video>",
                options: {
                    A: "The HTML attribute to play a video repeatedly is loop, not replay.",
                    B: "muted cannot be used without controls.",
                    C: "Hyphens are not allowed in video filenames."
                },
                answer: "A",
                explanation: "Use loop instead of replay."
            }
        ]
    },
    {
        topicLabel: "TOPIC 20 ERROR CHALLENGE",
        topicTitle: "HTML href",
        challenges: [
            {
                q: "Spot the anchor link mistake to a section with id=\"top\":",
                code: "<a href=\"top\">Back to Top</a>",
                options: {
                    A: "Same-page ID links start with a hash (#), like href=\"#top\".",
                    B: "href cannot point to an ID.",
                    C: "<a> cannot link within the same page."
                },
                answer: "A",
                explanation: "Prefix the target element's id with # (href=\"#top\")."
            },
            {
                q: "Identify the mistake in using href on a button element:",
                code: "<button href=\"quiz.html\">Start Quiz</button>",
                options: {
                    A: "<button> does not support href; use <a href=\"quiz.html\"> (or JS) for navigation links.",
                    B: "quiz.html must start with http://.",
                    C: "Buttons cannot navigate to other pages."
                },
                answer: "A",
                explanation: "The href attribute belongs on <a> (and <area>/<base>/<link>), not <button>."
            },
            {
                q: "What is wrong with this external URL in href?",
                code: "<a href=\"www.google.com\">Search</a>",
                options: {
                    A: "Without https:// (or http://), the browser treats www.google.com as a relative local file path instead of an external site.",
                    B: "href cannot contain dots (.).",
                    C: "<a> needs a src attribute too."
                },
                answer: "A",
                explanation: "Include the protocol for external websites: href=\"https://www.google.com\"."
            },
            {
                q: "Spot the syntax error in href:",
                code: "<a href\"contact.html\">Contact</a>",
                options: {
                    A: "Missing equals sign (=) between href and \"contact.html\".",
                    B: "Contact cannot be a link label.",
                    C: "href must be uppercase."
                },
                answer: "A",
                explanation: "Write href=\"contact.html\"."
            },
            {
                q: "Identify the wrong prefix for a phone call link:",
                code: "<a href=\"phone:+639123456789\">Call Us</a>",
                options: {
                    A: "Telephone links use the tel: scheme (href=\"tel:+639123456789\"), not phone:.",
                    B: "Plus signs (+) cannot be used in href.",
                    C: "<a> cannot trigger phone calls."
                },
                answer: "A",
                explanation: "Use tel: for clickable phone numbers."
            }
        ]
    },
    {
        topicLabel: "TOPIC 21 ERROR CHALLENGE",
        topicTitle: "HTML src",
        challenges: [
            {
                q: "Identify the error in how src is written here:",
                code: "<img src=profile.jpg alt=\"Profile\">",
                options: {
                    A: "Attribute values should be enclosed in quotation marks (src=\"profile.jpg\").",
                    B: "<img> cannot use alt together with src.",
                    C: "src should be written as source."
                },
                answer: "A",
                explanation: "Always wrap attribute values in quotes: src=\"profile.jpg\"."
            },
            {
                q: "Spot the wrong element using src:",
                code: "<p src=\"notes.txt\">Read notes</p>",
                options: {
                    A: "<p> does not support src; src is for embedded resources like <img>, <audio>, <video>, <iframe>, and <script>.",
                    B: "notes.txt must be uppercase.",
                    C: "<p> cannot hold text when attributes are used."
                },
                answer: "A",
                explanation: "Paragraphs (<p>) display text content directly and do not take a src attribute."
            },
            {
                q: "What is wrong with the spaces in this unencoded file path?",
                code: "<img src=\"my folder/my photo.jpg\" alt=\"Photo\">",
                options: {
                    A: "Spaces in file/folder names often break URLs on web servers; use hyphens or underscores (my-folder/my-photo.jpg).",
                    B: "Subfolders cannot be used in src.",
                    C: ".jpg files cannot be inside folders."
                },
                answer: "A",
                explanation: "Avoid raw spaces in web asset filenames and paths; use hyphens or underscores."
            },
            {
                q: "Identify the typo in the attribute name:",
                code: "<img scr=\"icon.png\" alt=\"Icon\">",
                options: {
                    A: "Typo: scr should be src (short for source).",
                    B: "icon.png must be .jpeg.",
                    C: "alt cannot match the filename."
                },
                answer: "A",
                explanation: "Spell the attribute src (source), not scr."
            },
            {
                q: "Spot the error in this external script tag:",
                code: "<script href=\"app.js\"></script>",
                options: {
                    A: "External JavaScript files use src=\"app.js\", not href.",
                    B: "<script> is a void tag without </script>.",
                    C: "app.js must be inside <p>."
                },
                answer: "A",
                explanation: "Use <script src=\"app.js\"></script>."
            }
        ]
    },
    {
        topicLabel: "TOPIC 22 ERROR CHALLENGE",
        topicTitle: "HTML class",
        challenges: [
            {
                q: "What is wrong with this element's class attribute?",
                code: "<div class=\"\">Box</div>",
                options: {
                    A: "The class attribute has an empty value (\"\") instead of a meaningful class name like \"box\".",
                    B: "<div> cannot have a class attribute.",
                    C: "class must start with a dot (.)."
                },
                answer: "A",
                explanation: "Provide a class name inside the quotes (e.g., class=\"box\")."
            },
            {
                q: "Spot the CSS selector symbol mistake inside the HTML class attribute:",
                code: "<p class=\".highlight-text\">Important</p>",
                options: {
                    A: "Do not include the leading dot (.) inside the HTML class attribute; only use the dot in CSS (.highlight-text).",
                    B: "Hyphens are not allowed in class names.",
                    C: "<p> cannot have a class."
                },
                answer: "A",
                explanation: "Write class=\"highlight-text\" in HTML and .highlight-text in CSS."
            },
            {
                q: "Identify the separator mistake when assigning two classes to one element:",
                code: "<button class=\"btn, btn-primary\">Save</button>",
                options: {
                    A: "Multiple class names in HTML are separated by spaces (class=\"btn btn-primary\"), not commas.",
                    B: "An element can only have one class.",
                    C: "Buttons cannot use class."
                },
                answer: "A",
                explanation: "Separate multiple class names with a space: class=\"btn btn-primary\"."
            },
            {
                q: "What is wrong with using className in plain HTML?",
                code: "<div className=\"card\">Profile</div>",
                options: {
                    A: "Plain HTML uses class=\"card\" (className is JSX/JavaScript DOM syntax).",
                    B: "card must be capitalized.",
                    C: "<div> cannot wrap text."
                },
                answer: "A",
                explanation: "In standard HTML files, always write class=\"card\"."
            },
            {
                q: "Spot the duplicate class attribute mistake on one tag:",
                code: "<div class=\"card\" class=\"shadow\">Item</div>",
                options: {
                    A: "Do not write class twice on the same tag; combine them into one attribute: class=\"card shadow\".",
                    B: "shadow is not a valid class name.",
                    C: "<div> needs an id before class."
                },
                answer: "A",
                explanation: "Combine multiple classes inside a single class attribute."
            }
        ]
    },
    {
        topicLabel: "TOPIC 23 ERROR CHALLENGE",
        topicTitle: "HTML Id",
        challenges: [
            {
                q: "Spot the uniqueness rule error in this HTML snippet:",
                code: "<p id=\"intro\">First paragraph</p>\n<p id=\"intro\">Second paragraph</p>",
                options: {
                    A: "An id must be unique on a page; reusing id=\"intro\" on two elements violates uniqueness.",
                    B: "id cannot be used on <p> tags.",
                    C: "id values cannot be lowercase."
                },
                answer: "A",
                explanation: "Each id value must be unique within a single HTML document; use class for shared styles."
            },
            {
                q: "Identify the hash symbol (#) mistake inside the HTML id attribute:",
                code: "<section id=\"#about\">About Us</section>",
                options: {
                    A: "Do not put # inside the HTML id attribute (use id=\"about\"); # is only used in CSS (#about) or href=\"#about\".",
                    B: "<section> cannot have an id.",
                    C: "id values must be numbers."
                },
                answer: "A",
                explanation: "Write id=\"about\" in HTML, and reference it as #about in CSS or anchor links."
            },
            {
                q: "What is wrong with having spaces inside an id value?",
                code: "<div id=\"main header\">Top Bar</div>",
                options: {
                    A: "HTML id values cannot contain spaces; use a hyphen or underscore instead (id=\"main-header\").",
                    B: "<div> cannot use id.",
                    C: "id values can only be 3 characters long."
                },
                answer: "A",
                explanation: "An element can only have one single-token id with no whitespace."
            },
            {
                q: "Spot the empty id attribute error:",
                code: "<h2 id=\"\">Section Title</h2>",
                options: {
                    A: "An id attribute must have a non-empty identifier value (e.g., id=\"section-title\").",
                    B: "<h2> cannot have an id.",
                    C: "id must be placed in </h2>."
                },
                answer: "A",
                explanation: "Always provide a unique, non-empty name for id."
            },
            {
                q: "Identify the mistake when trying to give one element two IDs:",
                code: "<footer id=\"footer bottom-bar\">Copyright</footer>",
                options: {
                    A: "Unlike class, an element cannot have multiple space-separated IDs—give it one unique id (and use class if you need multiple hooks).",
                    B: "<footer> cannot have attributes.",
                    C: "IDs must be wrapped in parentheses."
                },
                answer: "A",
                explanation: "Each element can only have a single unique id without spaces."
            }
        ]
    }
];




const allLessonChallenges = htmlIdentifyChallenges.map((item, idx) => ({
    lessonNumber: idx + 1,
    topicLabel: item.topicLabel || `TOPIC ${idx + 1} ERROR CHALLENGE`,
    topicTitle: item.topicTitle || `Lesson ${idx + 1}`,
    questions: Array.isArray(item.challenges) ? item.challenges : []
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
const IDENTIFY_STORAGE_KEY = "weblearn_html_identify_unlocked_lesson"; // stores highest unlocked index (0-based)
let currentLessonIndex = 0;
let heartsRemaining = MAX_HEARTS;
let answeredQuestions = {};
let lastLostHeartIndex = -1;

function onIdentifyCompleted() {
    localStorage.setItem('weblearn_html_identify_done', '10' 20);
}

function getHighestUnlockedIndex(totalLessons = allLessonChallenges.length) {
    const saved = Number(localStorage.getItem(IDENTIFY_STORAGE_KEY));
    if (Number.isNaN(saved) || saved < 0) return 0;
    return Math.min(saved, Math.max(0, totalLessons - 1));
}

function unlockNextLesson(completedIndex, totalLessons = allLessonChallenges.length) {
    const currentHighest = getHighestUnlockedIndex(totalLessons);
    const nextIndex = Math.min(completedIndex + 1, Math.max(0, totalLessons - 1));
    if (nextIndex > currentHighest) {
        localStorage.setItem(IDENTIFY_STORAGE_KEY, String(nextIndex));
    }
}

function isLessonUnlocked(index, totalLessons = allLessonChallenges.length) {
    return index >= 0 && index <= getHighestUnlockedIndex(totalLessons);
}

// URL ?lesson= or ?topic= support (restricted sa unlocked lessons)
const params = new URLSearchParams(window.location.search);
const initialParam = Number(params.get("lesson") ?? params.get("topic") ?? 1);
const highestUnlocked = getHighestUnlockedIndex();

if (!Number.isNaN(initialParam)) {
    const normalized = initialParam >= 1 && initialParam <= allLessonChallenges.length ? initialParam - 1 : initialParam;
    const clamped = Math.max(0, Math.min(normalized, allLessonChallenges.length - 1));
    currentLessonIndex = isLessonUnlocked(clamped) ? clamped : highestUnlocked;
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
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

    allLessonChallenges.forEach((lessonObj, idx) => {
        const isLocked = !isLessonUnlocked(idx);
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lesson-nav-btn${idx === currentLessonIndex ? " active" : ""}${isLocked ? " locked" : ""}`;
        btn.disabled = isLocked;
        btn.setAttribute("aria-disabled", String(isLocked));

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
    const currentLesson = allLessonChallenges[currentLessonIndex];
    const total = currentLesson.questions.length;
    const correctCount = Object.values(answeredQuestions).filter((item) => item.isCorrect).length;
    quizScoreDisplay.textContent = `Score: ${correctCount} / ${total}`;
    quizProgressBadge.textContent = `Lesson ${currentLesson.lessonNumber} of ${allLessonChallenges.length} (${total} Bug${total === 1 ? "" : "s"})`;
}

function lockAllQuestionsOutOfHearts() {
    const allOptionBtns = quizQuestionsContainer.querySelectorAll(".option-btn");
    allOptionBtns.forEach((btn) => {
        btn.disabled = true;
    });

    quizResultSummary.style.display = "block";
    quizResultSummary.className = "quiz-result-summary err";
    quizResultSummary.innerHTML = `
        <strong>Out of Hearts!</strong> You used all ${MAX_HEARTS} hearts on Lesson ${currentLessonIndex + 1}. Click <strong>Reset / Try Again</strong> to retry this error challenge.
    `;
}

function renderLessonChallenges() {
    const currentLesson = allLessonChallenges[currentLessonIndex];
    const questions = currentLesson.questions || [];

    quizTopicLabel.textContent = currentLesson.topicLabel;
    quizTitle.textContent = `${currentLesson.topicTitle} — Identify the Error`;
    if (quizSubtitle) {
        quizSubtitle.textContent = `Spot the syntax bug, wrong attribute, or tag mistake in each snippet. Each wrong pick costs 1 heart (${MAX_HEARTS} hearts total).`;
    }
    quizResultSummary.style.display = "none";
    quizResultSummary.className = "quiz-result-summary";

    renderHearts();
    updateScoreDisplay();
    quizQuestionsContainer.innerHTML = "";

    if (questions.length === 0) {
        quizQuestionsContainer.innerHTML = `<div class="question-card"><p class="question-text">No error challenges found for this lesson.</p></div>`;
        return;
    }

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
        const optionEntries = Object.entries(qItem.options || {});

        optionEntries.forEach(([letter, optText]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.innerHTML = `<strong>${escapeHTML(letter)}.</strong> <span>${escapeHTML(optText)}</span>`;

            if (existingAnswer) {
                btn.disabled = true;
                if (letter === qItem.answer) {
                    btn.classList.add(existingAnswer.chosenLetter === letter ? "selected-correct" : "reveal-correct");
                } else if (letter === existingAnswer.chosenLetter && !existingAnswer.isCorrect) {
                    btn.classList.add("selected-wrong");
                }
            } else if (heartsRemaining <= 0) {
                btn.disabled = true;
            }

            btn.addEventListener("click", () => {
                if (answeredQuestions[qIdx] || heartsRemaining <= 0) return;

                const isCorrect = letter === qItem.answer;
                answeredQuestions[qIdx] = { chosenLetter: letter, isCorrect };

                if (!isCorrect) {
                    lastLostHeartIndex = heartsRemaining - 1;
                    heartsRemaining = Math.max(0, heartsRemaining - 1);
                    renderHearts();
                }

                updateScoreDisplay();
                renderLessonChallenges();

                if (heartsRemaining <= 0) {
                    lockAllQuestionsOutOfHearts();
                }
            });

            card.appendChild(btn);
        });

        if (existingAnswer) {
            const note = document.createElement("div");
            note.className = `question-note ${existingAnswer.isCorrect ? "ok" : "err"}`;
            const correctText = qItem.options?.[qItem.answer] ?? "";
            const tip = qItem.explanation ? ` — ${qItem.explanation}` : "";
            note.textContent = existingAnswer.isCorrect
                ? `Bug spotted! (${qItem.answer}. ${correctText})${tip}`
                : `Not quite (-1 heart). Correct answer: ${qItem.answer}. ${correctText}${tip}`;
            card.appendChild(note);
        }

        quizQuestionsContainer.appendChild(card);
    });

    if (heartsRemaining <= 0) {
        lockAllQuestionsOutOfHearts();
    }
}

submitQuizBtn?.addEventListener("click", () => {
    const currentLesson = allLessonChallenges[currentLessonIndex];
    const total = currentLesson.questions.length;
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
        quizResultSummary.textContent = `You answered ${answeredCount} of ${total} error challenges. Please answer all questions before checking/submitting.`;
        return;
    }

    if (correctCount < total) {
        quizResultSummary.className = "quiz-result-summary err";
        quizResultSummary.innerHTML = `
            Score: <strong>${correctCount} / ${total}</strong>. Spot all ${total} bugs correctly to unlock Lesson ${currentLessonIndex + 2}. Click <strong>Reset / Try Again</strong> to try again.
        `;
        return;
    }

    unlockNextLesson(currentLessonIndex);
    renderSidebar();

    const hasNextLesson = currentLessonIndex + 1 < allLessonChallenges.length;
    quizResultSummary.className = "quiz-result-summary ok";
    quizResultSummary.innerHTML = `
        Completed Lesson ${currentLesson.lessonNumber} (${escapeHTML(currentLesson.topicTitle)}) Error Challenge!
        Final Score: <strong>${correctCount} / ${total}</strong> (${heartsRemaining} heart(s) remaining).
        ${hasNextLesson ? `<br><button type="button" id="nextLessonBtn" class="btn-submit-quiz" style="margin-top: 10px;">Proceed to Lesson ${currentLessonIndex + 2} &rarr;</button>` : "<br>Congratulations! You unlocked and finished all 23 HTML error challenges!"}
    `;

    document.getElementById("nextLessonBtn")?.addEventListener("click", () => {
        selectLesson(currentLessonIndex + 1);
    });
});

retryQuizBtn?.addEventListener("click", () => {
    heartsRemaining = MAX_HEARTS;
    answeredQuestions = {};
    lastLostHeartIndex = -1;
    renderLessonChallenges();
});

function selectLesson(index) {
    if (!isLessonUnlocked(index)) return;

    currentLessonIndex = Math.max(0, Math.min(index, allLessonChallenges.length - 1));
    heartsRemaining = MAX_HEARTS;
    answeredQuestions = {};
    lastLostHeartIndex = -1;

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lesson", String(currentLessonIndex + 1));
    window.history.replaceState({}, "", nextUrl);

    syncModeLinks();
    renderSidebar();
    renderLessonChallenges();
}

selectLesson(currentLessonIndex);