export function startSaveTheDate(): void {
  const CONFIG = {
    names: ["Meryl", "Joshua"],
    date: "2027-05-01T14:00:00+08:00",
    timeZone: "Asia/Manila",
    note: "Invitations to follow",
    doneMessage: "Today's the day",
  };

  const target = new Date(CONFIG.date).getTime();

  const $ = (id: string) => document.getElementById(id) as HTMLElement;

  function ordinal(n: number): string {
    if (n % 100 >= 11 && n % 100 <= 13) return "th";
    return ["th", "st", "nd", "rd"][n % 10] ?? "th";
  }

  function renderDate(): void {
    const d = new Date(CONFIG.date);
    const day = Number(d.toLocaleDateString("en-GB", { day: "numeric", timeZone: CONFIG.timeZone }));
    const month = d.toLocaleDateString("en-GB", {
      month: "long",
      timeZone: CONFIG.timeZone,
    });
    $("when").innerHTML = `${day}<sup>${ordinal(day)}</sup> of ${month}`;
  }

  function tick(): void {
    const diff = target - Date.now();

    if (diff <= 0) {
      $("countdown").textContent = CONFIG.doneMessage;
      $("countdown").classList.add("done");
      clearInterval(timer);
      return;
    }

    const s = Math.floor(diff / 1000);
    const values: Record<string, number> = {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };

    for (const [unit, n] of Object.entries(values)) {
      $(`u-${unit}`).textContent = `${n} ${n === 1 ? unit.slice(0, -1) : unit}`;
    }
  }

  document.title = `Save the date: ${CONFIG.names.join(" & ")}`;
  $("note").textContent = CONFIG.note;
  renderDate();

  const timer = setInterval(tick, 1000);
  tick();
}
