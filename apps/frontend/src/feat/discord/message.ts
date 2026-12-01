export const sendDiscordMessageWithPrompt = async () => {
  const message = prompt("What do you want to say?");
  if (message) {
    await sendDiscordMessage(message);
  }
};

export const sendDiscordMessage = async (message: string) => {
  await fetch(`https://discord-huqfrfs7ca-uc.a.run.app?message=${message}`);
};
