const { Telegraf } = require('telegraf');
const { exec } = require('child_process');
require('dotenv').config();

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);
const OWNER_ID = parseInt(process.env.MY_USER_ID);

bot.on('text', async (ctx) => {
    if (ctx.from.id !== OWNER_ID) return ctx.reply("Unauthorized.");

    const userPrompt = ctx.message.text;
    await ctx.reply("🤖 Thinking...");

    // --yolo: allows the CLI to execute commands without manual confirmation
    // --agent: points to your skills.md file
    const command = `gemini --yolo --agent skills.md "${userPrompt}"`;

    exec(command, { env: { ...process.env, PATH: process.env.PATH } }, (error, stdout, stderr) => {
        if (error) {
            return ctx.reply(`❌ Error: ${error.message}`);
        }
        
        // Return the CLI output (which includes the reasoning and results)
        const output = stdout || stderr;
        ctx.reply(output.slice(0, 4000) || "Task completed with no output.");
    });
});

bot.launch();