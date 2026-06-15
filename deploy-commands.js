const { REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

const commands = [
  new SlashCommandBuilder()
    .setName('attendance')
    .setDescription('Attendance tracking bot')
    .addSubcommand((sub) =>
      sub.setName('start').setDescription('Start attendance check'),
    )
    .addSubcommand((sub) =>
      sub.setName('output').setDescription('Show current attendance'),
    )
    .addSubcommand((sub) =>
      sub.setName('close').setDescription('Reset attendance data'),
    )
    .toJSON(),
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('スラッシュコマンドを登録中...');
    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands },
    );
    console.log('登録完了！');
  } catch (err) {
    console.error(err);
  }
})();
