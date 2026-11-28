import { App, Modal, Notice, Plugin, Setting, TFile, moment, normalizePath } from 'obsidian';

const HEADING = '## Log';

interface DailyNotesConfig {
	folder?: string;
	format?: string;
}

export default class QuickLogPlugin extends Plugin {
	async onload() {
		this.addRibbonIcon('pencil-line', 'Quick Log', () => this.openPrompt());

		this.addCommand({
			id: 'add-entry',
			name: '今日のデイリーノートに一行ログを追記',
			callback: () => this.openPrompt(),
		});
	}

	private openPrompt() {
		new LogModal(this.app, async (text) => {
			const file = await this.appendToToday(text);
			new Notice(`${file.basename} に追記しました`);
		}).open();
	}

	/** Reads the core Daily notes settings so the plugin follows the vault's own folder and format. */
	private async dailyConfig(): Promise<Required<DailyNotesConfig>> {
		const path = normalizePath(`${this.app.vault.configDir}/daily-notes.json`);
		let config: DailyNotesConfig = {};
		if (await this.app.vault.adapter.exists(path)) {
			config = JSON.parse(await this.app.vault.adapter.read(path)) as DailyNotesConfig;
		}
		return { folder: config.folder ?? '', format: config.format || 'YYYY-MM-DD' };
	}

	async appendToToday(text: string): Promise<TFile> {
		const { folder, format } = await this.dailyConfig();
		const path = normalizePath(`${folder}/${moment().format(format)}.md`);
		const line = `- ${moment().format('HH:mm')} ${text}`;

		const existing = this.app.vault.getAbstractFileByPath(path);
		if (!(existing instanceof TFile)) {
			if (folder && !this.app.vault.getAbstractFileByPath(folder)) {
				await this.app.vault.createFolder(folder);
			}
			return this.app.vault.create(path, `---\ntags:\n  - daily\n---\n${HEADING}\n\n${line}\n`);
		}

		await this.app.vault.process(existing, (data) => insertUnderHeading(data, line));
		return existing;
	}
}

/** Appends `line` to the end of the "## Log" section, creating the section if it is missing. */
export function insertUnderHeading(data: string, line: string): string {
	const lines = data.split('\n');
	const start = lines.findIndex((l) => l.trim() === HEADING);
	if (start === -1) {
		const body = data.replace(/\n*$/, '');
		return `${body}\n\n${HEADING}\n\n${line}\n`;
	}
	let end = lines.length;
	for (let i = start + 1; i < lines.length; i++) {
		if (/^#{1,2} /.test(lines[i] ?? '')) {
			end = i;
			break;
		}
	}
	// Insert after the last non-empty line of the section.
	let at = end;
	while (at > start + 1 && (lines[at - 1] ?? '').trim() === '') at--;
	if (at === start + 1) {
		lines.splice(at, 0, '', line);
	} else {
		lines.splice(at, 0, line);
	}
	return lines.join('\n');
}

class LogModal extends Modal {
	private value = '';

	constructor(app: App, private onSubmit: (text: string) => Promise<void>) {
		super(app);
	}

	onOpen() {
		this.setTitle('Quick Log');
		new Setting(this.contentEl).setName('メモ').addText((t) => {
			t.setPlaceholder('いま考えていること…').onChange((v) => (this.value = v));
			t.inputEl.addEventListener('keydown', (e) => {
				if (e.key === 'Enter' && !e.isComposing) {
					e.preventDefault();
					void this.submit();
				}
			});
			window.setTimeout(() => t.inputEl.focus(), 0);
		});
		new Setting(this.contentEl).addButton((b) =>
			b.setButtonText('追記').setCta().onClick(() => void this.submit()),
		);
	}

	private async submit() {
		const text = this.value.trim();
		if (!text) return;
		this.close();
		await this.onSubmit(text);
	}

	onClose() {
		this.contentEl.empty();
	}
}
