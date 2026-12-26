import DOMPurify from "dompurify";

const showdown = require("showdown");

function convert_text(text) {
    const converter = new showdown.Converter();
    return DOMPurify.sanitize(converter.makeHtml(text));
}

export {convert_text}