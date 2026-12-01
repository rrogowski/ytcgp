export const sendDiscordMessage = async (
  botToken: string,
  channelId: string,
  message: string,
) => {
  const response = await fetch(
    `https://discord.com/api/v10/channels/${channelId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bot ${botToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: message }),
    },
  );
  if (response.status !== 200) {
    const json = await response.json();
    throw Error(JSON.stringify(json));
  }
};
