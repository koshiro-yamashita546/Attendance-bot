const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} = require('discord.js');
require('dotenv').config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// userId -> { status: '参加'|'遅刻'|'欠席', displayName: string }
const attendanceMap = new Map();
let attendanceMessage = null;

function buildButtonRow(disabled = false) {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('attend_join')
      .setLabel('参加')
      .setStyle(ButtonStyle.Success)
      .setDisabled(disabled),
    new ButtonBuilder()
      .setCustomId('attend_late')
      .setLabel('遅刻')
      .setStyle(ButtonStyle.Primary)
      .setDisabled(disabled),
    new ButtonBuilder()
      .setCustomId('attend_absent')
      .setLabel('欠席')
      .setStyle(ButtonStyle.Danger)
      .setDisabled(disabled),
  );
}

function buildSummaryEmbed() {
  const joiners = [];
  const lateList = [];
  for (const [, data] of attendanceMap) {
    if (data.status === '参加') joiners.push(data.displayName);
    else if (data.status === '遅刻') lateList.push(data.displayName);
  }

  return new EmbedBuilder()
    .setTitle('📋 出欠確認')
    .setColor(0x5865f2)
    .addFields(
      {
        name: `✅ 参加 (${joiners.length}人)`,
        value: joiners.length > 0 ? joiners.join('\n') : 'なし',
      },
      {
        name: `🕐 遅刻 (${lateList.length}人)`,
        value: lateList.length > 0 ? lateList.join('\n') : 'なし',
      },
    )
    .setTimestamp();
}

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (interaction.isChatInputCommand()) {
    const { commandName } = interaction;

    if (commandName === 'attendance') {
      const sub = interaction.options.getSubcommand();

      if (sub === 'start') {
        attendanceMap.clear();
        const reply = await interaction.reply({
          content: '**出欠確認** ボタンを押して回答してください！',
          components: [buildButtonRow()],
          fetchReply: true,
        });
        attendanceMessage = reply;
        return;
      }

      if (sub === 'output') {
        await interaction.reply({ embeds: [buildSummaryEmbed()] });
        return;
      }

      if (sub === 'close') {
        attendanceMap.clear();
        if (attendanceMessage) {
          try {
            await attendanceMessage.edit({ components: [buildButtonRow(true)] });
          } catch {
            // message may have been deleted; ignore
          }
          attendanceMessage = null;
        }
        await interaction.reply({ content: '出欠確認をリセットしました。', ephemeral: true });
        return;
      }
    }
  }

  if (interaction.isButton()) {
    const statusMap = {
      attend_join: '参加',
      attend_late: '遅刻',
      attend_absent: '欠席',
    };
    const status = statusMap[interaction.customId];
    if (!status) return;

    const userId = interaction.user.id;
    const displayName =
      interaction.member?.displayName ??
      interaction.user.globalName ??
      interaction.user.username;
    const prev = attendanceMap.get(userId);
    attendanceMap.set(userId, { status, displayName });

    const msg =
      prev && prev.status !== status
        ? `「${prev.status}」→「${status}」に変更しました！`
        : `「${status}」で記録しました！`;

    await interaction.reply({ content: msg, ephemeral: true });
  }
});

client.login(process.env.DISCORD_TOKEN);
