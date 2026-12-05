import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import { publicIpv4, publicIpv6 } from "public-ip";

export const data = new SlashCommandBuilder().setName("homeip").setDescription("Show the home IP address");

async function safePublicIp(ipFunc: () => Promise<string>): Promise<string> {
  try {
    return await ipFunc();
  } catch {
    return "Unavailable";
  }
}

export async function execute(interaction: ChatInputCommandInteraction): Promise<void> {
  await interaction.deferReply();

  const ipv4 = await safePublicIp(publicIpv4);
  const ipv6 = await safePublicIp(publicIpv6);

  let msg = "IPs :\n```\n";
  msg += `IPv4: ${ipv4}\nIPv6: ${ipv6}`;
  msg += "\n```";

  await interaction.editReply(msg);
}
