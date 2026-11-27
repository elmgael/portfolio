// Builds simple, text-based CV PDFs from cv_en.txt / cv_pt.txt.
// Single column, standard fonts, real selectable text in reading order — easy for
// ATS and AI tools to parse. Run with: npm run cv:pdf
import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync, readFileSync } from 'node:fs';

const ACCENT = '#884f61';
const TEXT = '#16130f';
const MUTED = '#5a534a';
const RULE = '#d6cec0';
const MARGIN = 56;

const jobs = [
	{ src: 'cv_en.txt', out: 'public/cv/pedro-parente-cv-en.pdf', lang: 'en-GB', subject: 'Curriculum Vitae' },
	{ src: 'cv_pt.txt', out: 'public/cv/pedro-parente-cv-pt.pdf', lang: 'pt-PT', subject: 'Currículo' },
];

const linkFor = (s) => {
	if (/^\S+@\S+\.\w+$/.test(s)) return `mailto:${s}`;
	if (/^(www\.)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(s)) return `https://${s}`;
	return null;
};

/** Writes text with **bold** segments, continuing on the same line(s). */
function rich(doc, text, opts) {
	const parts = text.split(/(\*\*[^*]+\*\*)/).filter(Boolean);
	parts.forEach((p, i) => {
		const bold = p.startsWith('**');
		doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').text(bold ? p.slice(2, -2) : p, {
			...opts,
			continued: i < parts.length - 1,
		});
	});
}

function build({ src, out, lang, subject }) {
	const lines = readFileSync(src, 'utf8').split(/\r?\n/);
	const name = lines.find((l) => l.startsWith('# '))?.slice(2).trim() ?? 'CV';
	const headline = lines.find((l) => /^\*\*.+\*\*$/.test(l.trim()))?.trim().slice(2, -2) ?? '';

	const doc = new PDFDocument({
		size: 'A4',
		margins: { top: 50, bottom: 50, left: MARGIN, right: MARGIN },
		lang,
		displayTitle: true,
		info: {
			Title: `${name} — ${subject}`,
			Author: name,
			Subject: `${subject} · ${headline}`,
			Keywords: 'CV, Software Engineer, Full-Stack Developer, Laravel, NestJS, React, Next.js, SvelteKit, TypeScript, PHP',
		},
	});
	mkdirSync('public/cv', { recursive: true });
	doc.pipe(createWriteStream(out));

	const width = doc.page.width - MARGIN * 2;
	let inHeader = true;
	let afterSubheading = false;

	for (const raw of lines) {
		const line = raw.trim();
		if (!line) continue;

		if (line.startsWith('# ')) {
			doc.font('Helvetica-Bold').fontSize(22).fillColor(TEXT).text(line.slice(2));
			doc.moveDown(0.15);
			continue;
		}

		if (line.startsWith('## ')) {
			inHeader = false;
			doc.moveDown(0.9);
			doc.font('Helvetica-Bold').fontSize(10.5).fillColor(ACCENT)
				.text(line.slice(3).toUpperCase(), { characterSpacing: 0.8 });
			const y = doc.y + 2;
			doc.moveTo(MARGIN, y).lineTo(MARGIN + width, y).lineWidth(0.6).strokeColor(RULE).stroke();
			doc.y = y + 7;
			continue;
		}

		if (line.startsWith('### ')) {
			doc.moveDown(0.1);
			doc.font('Helvetica-Bold').fontSize(11).fillColor(TEXT).text(line.slice(4));
			afterSubheading = true;
			continue;
		}

		if (inHeader) {
			if (/^\*\*.+\*\*$/.test(line)) {
				doc.font('Helvetica-Bold').fontSize(12).fillColor(ACCENT).text(line.slice(2, -2));
				doc.moveDown(0.35);
			} else {
				// Contact line: "a · b · c", with emails and domains as links.
				const parts = line.split(' · ');
				doc.font('Helvetica').fontSize(9.5).fillColor(MUTED);
				parts.forEach((p, i) => {
					const last = i === parts.length - 1;
					doc.text(p, { link: linkFor(p), continued: !last });
					if (!last) doc.text('  ·  ', { link: null, continued: true });
				});
				doc.moveDown(0.1);
			}
			continue;
		}

		if (afterSubheading && !line.startsWith('- ')) {
			doc.font('Helvetica-Oblique').fontSize(9.5).fillColor(MUTED).text(line);
			doc.moveDown(0.4);
			afterSubheading = false;
			continue;
		}
		afterSubheading = false;

		if (line.startsWith('- ')) {
			const y = doc.y;
			doc.font('Helvetica').fontSize(10).fillColor(ACCENT).text('•', MARGIN + 2, y);
			doc.fillColor(TEXT);
			doc.x = MARGIN + 14;
			doc.y = y;
			rich(doc, line.slice(2), { width: width - 14, lineGap: 1.5 });
			doc.x = MARGIN;
			doc.moveDown(0.3);
			continue;
		}

		doc.fontSize(10).fillColor(TEXT);
		rich(doc, line, { width, lineGap: 2 });
		doc.moveDown(0.3);
	}

	doc.end();
	console.log(`✓ ${out}`);
}

jobs.forEach(build);
