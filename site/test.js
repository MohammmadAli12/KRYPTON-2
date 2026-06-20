const jsdom = require('jsdom');
const { JSDOM } = jsdom;
const fs = require('fs');

const dom = new JSDOM(`<!DOCTYPE html><html><body>
  <div id="react-services-heading"></div>
  <div id="react-industries-heading"></div>
  <div id="react-industries-grid"></div>
</body></html>`, {
  runScripts: "dangerously",
  resources: "usable"
});

const scriptContent = fs.readFileSync('./public/assets/js/react-bundle.js', 'utf8');

const scriptEl = dom.window.document.createElement('script');
scriptEl.textContent = scriptContent;
dom.window.onerror = function (msg, url, lineNo, columnNo, error) {
  console.error("Browser Error:", error);
};
dom.window.document.body.appendChild(scriptEl);

// Dispatch DOMContentLoaded
const event = dom.window.document.createEvent('Event');
event.initEvent('DOMContentLoaded', true, true);
dom.window.document.dispatchEvent(event);

setTimeout(() => {
  console.log("Services HTML:", dom.window.document.getElementById('react-services-heading').innerHTML);
}, 1000);
