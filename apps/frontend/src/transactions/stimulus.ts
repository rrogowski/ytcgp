import { doc } from "firebase/firestore";
import { sendDiscordMessage } from "../feat/discord/message";
import { executeTransaction } from "../lib/firestore";
import { profilesRef } from "../models/profile";

export const giveStimulusTransaction = async (
  initiatorDisplayName: string | null,
  allotmentType: "duel reward" | "stimmy",
  profileIds: string[],
  yen: number,
  wonderPoints: number,
) => {
  if (
    !confirm(
      `Are you sure you want to give everyone ¥${yen} and ${wonderPoints} ₩?`,
    )
  ) {
    return;
  }

  const reason = prompt("Enter a reason (optional)");

  await executeTransaction(async (t) => {
    const profiles = await Promise.all(
      profileIds.map(async (id) => {
        const ref = doc(profilesRef, id);
        return { ref, data: (await t.get(ref)).data() };
      }),
    );

    for (const profile of profiles) {
      if (!profile.data) {
        throw Error(`invalid profile: ${profile.ref.id}`);
      }
      t.update(profile.ref, {
        money: profile.data.money + yen,
        wonderPoints: profile.data.wonderPoints + wonderPoints,
      });
    }
  });

  const nickname =
    initiatorDisplayName === "Roman Rogowski"
      ? "Dev Roni"
      : initiatorDisplayName === "Will Hairfield"
        ? "Mod Will"
        : "Hacker ???";
  const emoji = allotmentType === "duel reward" ? "😌" : "🤑";
  sendDiscordMessage(
    `[TEST] ${nickname} granted a ${allotmentType} ${emoji} Reason: ${reason ?? `guess what i said, guess what i said......... becuh`}`,
  );
};
