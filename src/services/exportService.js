const puppeteer = require('puppeteer');
const handlebars = require('handlebars');
const fs = require('fs');
const path = require('path');
const Docxtemplater = require('docxtemplater');
const PizZip = require('pizzip');

class ExportService {
  constructor() {
    this.templateCache = {};
  }

  loadTemplate(name) {
    if (this.templateCache[name]) return this.templateCache[name];
    const filePath = path.join(__dirname, '..', 'templates', `${name}.hbs`);
    const source = fs.readFileSync(filePath, 'utf8');
    this.templateCache[name] = handlebars.compile(source);
    return this.templateCache[name];
  }

  async generatePDF(reportData, outputPath, templateName = 'report') {
    const template = this.loadTemplate(templateName);
    const html = template(reportData);

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none']
    });

    try {
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'networkidle0' });
      const pdfBuffer = await page.pdf({
        format: 'A4',
        landscape: true,
        printBackground: true,
        margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' }
      });
      fs.writeFileSync(outputPath, pdfBuffer);
      return outputPath;
    } finally {
      await browser.close();
    }
  }

  async generateDOCX(reportData, outputPath) {
    const templatePath = path.join(__dirname, '..', 'templates', 'report.docx');
    const content = fs.readFileSync(templatePath, 'binary');
    const zip = new PizZip(content);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreak: true });
    doc.render(reportData);
    const buf = doc.getZip().generate({ type: 'nodebuffer' });
    fs.writeFileSync(outputPath, buf);
    return outputPath;
  }
}

module.exports = new ExportService();
