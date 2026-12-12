import { readFileSync, writeFileSync } from 'node:fs';

const [workflowPath, credentialsPath] = process.argv.slice(2);
const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

if (!workflowPath || !credentialsPath || !token || !chatId) {
  throw new Error('Workflow paths and both Telegram secrets are required.');
}

const workflow = JSON.parse(readFileSync(
  new URL('../workflows/job_search_automation.json', import.meta.url), 'utf8',
));
const config = workflow.nodes.find((node) => node.name === 'Cấu hình');
const preview = process.env.PREVIEW === 'true';
config.parameters.jsCode = `return [{ json: { chatId: ${JSON.stringify(chatId)}, preview: ${preview}, csvPath: '/project/data/viec-lam.csv' } }];`;

const credential = {
  id: 'JobSearchTelegram',
  name: 'Job Search Telegram',
  type: 'telegramApi',
  data: { accessToken: token },
};
const telegram = workflow.nodes.find((node) => node.type === 'n8n-nodes-base.telegram');
telegram.disabled = false;
telegram.credentials = {
  telegramApi: { id: credential.id, name: credential.name },
};

writeFileSync(workflowPath, JSON.stringify(workflow), { mode: 0o600 });
writeFileSync(credentialsPath, JSON.stringify([credential]), { mode: 0o600 });
