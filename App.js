import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, ScrollView, TouchableOpacity, TextInput, Linking, StyleSheet, Platform, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { API_URL, CATALOG as LOCAL_CATALOG, SAMPLE } from "./data";

const C = { bg: "#f5f4ef", card: "#fff", ink: "#1f1e1d", mute: "#6b6a68", teal: "#0f6e6e", tealBg: "#e3f1f0", amber: "#d98a00", amberBg: "#fdf3dc", line: "#e4e2da" };
const I = ({ n, c = C.mute, s: sz = 18 }) => <Ionicons name={n} size={sz} color={c} />;

const Chip = ({ label, icon, on, disabled, onPress }) => (
  <TouchableOpacity disabled={disabled} onPress={onPress} style={[s.chip, on && { backgroundColor: C.teal, borderColor: C.teal }, disabled && { opacity: 0.5 }]}>
    {icon && <View style={{ marginRight: 6 }}><I n={icon} c={on ? "#fff" : C.teal} s={15} /></View>}
    <Text style={{ color: on ? "#fff" : C.ink, fontSize: 13 }}>{label}</Text>
  </TouchableOpacity>
);

function Sources({ catalog, initial, onDone }) {
  const [subs, setSubs] = useState(initial?.subs || {});
  const [lang, setLang] = useState(initial?.lang || "Both");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState(null);
  const edit = (id, fn) => setSubs((p) => { const cur = p[id] || { topics: [], course: null }; const nx = fn({ ...cur, topics: [...cur.topics] }); const o = { ...p }; if (nx.topics.length) o[id] = nx; else delete o[id]; return o; });
  const toggle = (id, t) => edit(id, (c) => { c.topics = c.topics.includes(t) ? c.topics.filter((x) => x !== t) : [...c.topics, t]; return c; });
  const setCourse = (id, course) => edit(id, (c) => { c.course = course; return c; });
  const n = Object.keys(subs).length;
  const match = (x) => !q || (x.name + " " + x.group + " " + x.topics.map((t) => t.label).join(" ")).toLowerCase().includes(q.toLowerCase());
  const groups = [...new Set(catalog.sources.map((x) => x.group))];
  return (
    <ScrollView contentContainerStyle={s.pad} keyboardShouldPersistTaps="handled">
      <Text style={s.h1}>What do you want to follow?</Text>
      <Text style={s.mute}>Choose any sites and topics. Mix as many as you like, and change them anytime.</Text>
      <View style={[s.search, s.rowc]}>
        <I n="search" /><TextInput value={q} onChangeText={setQ} placeholder="Search sites or topics, e.g. backlog" style={{ flex: 1, marginLeft: 8, color: C.ink }} />
      </View>
      {groups.map((g) => {
        const list = catalog.sources.filter((x) => x.group === g && match(x));
        if (!list.length) return null;
        return (
          <View key={g}>
            <Text style={s.label}>{g}</Text>
            {list.map((x) => {
              const sub = subs[x.id]; const isOpen = openId === x.id;
              return (
                <View key={x.id} style={[s.card, x.soon && { opacity: 0.55 }, sub && { borderColor: C.teal }]}>
                  <TouchableOpacity disabled={x.soon} style={s.rowc} onPress={() => setOpenId(isOpen ? null : x.id)}>
                    <View style={s.iconBox}><I n={x.icon} c={C.teal} s={22} /></View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={s.title}>{x.name}</Text>
                      <Text style={s.mute}>{x.soon ? "Coming soon" : sub ? sub.topics.length + " topic(s) selected" : "Tap to choose topics"}</Text>
                    </View>
                    {sub ? <I n="checkmark-circle" c={C.teal} s={22} /> : !x.soon && <I n={isOpen ? "chevron-up" : "chevron-down"} />}
                  </TouchableOpacity>
                  {isOpen && (<View style={{ marginTop: 12 }}>
                    <View style={s.row}>{x.topics.map((t) => <Chip key={t.id} label={t.label} on={sub?.topics.includes(t.id)} onPress={() => toggle(x.id, t.id)} />)}</View>
                    {x.courses && sub && (<>
                      <Text style={[s.mute, { marginBottom: 6 }]}>Only for a course (optional)</Text>
                      <View style={s.row}>
                        <Chip label="All courses" on={!sub.course} onPress={() => setCourse(x.id, null)} />
                        {x.courses.map((c) => <Chip key={c} label={c} on={sub.course === c} onPress={() => setCourse(x.id, c)} />)}
                      </View>
                    </>)}
                  </View>)}
                </View>
              );
            })}
          </View>
        );
      })}
      <Text style={s.label}>Summary language</Text>
      <View style={s.row}>{["English", "Malayalam", "Both"].map((l) => <Chip key={l} label={l} on={lang === l} onPress={() => setLang(l)} />)}</View>
      <TouchableOpacity disabled={!n} style={[s.btn, !n && { opacity: 0.4 }]} onPress={() => onDone({ subs, lang })}>
        <Text style={s.btnT}>{n ? "Continue with " + n + " site" + (n > 1 ? "s" : "") : "Pick at least one topic"}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[s.rowc, { justifyContent: "center", marginTop: 16 }]} onPress={() => Linking.openURL("mailto:hello@nottam.app?subject=Request%20a%20source")}>
        <I n="add-circle-outline" c={C.teal} /><Text style={{ color: C.teal, marginLeft: 6 }}>Missing a site? Request a source</Text>
      </TouchableOpacity>
      <Text style={[s.mute, { marginTop: 16, fontSize: 11 }]}>Nottam is not an official app. It shows information from official sources; always verify on the official notice.</Text>
    </ScrollView>
  );
}

const Summary = ({ a, lang }) => (
  <View>
    {lang !== "Malayalam" && <Text style={s.body}>{a.en}</Text>}
    {lang !== "English" && <Text style={[s.body, { marginTop: 6 }]}>{a.ml}</Text>}
  </View>
);

function Feed({ title, sub, alerts, lang, saved, onOpen, onSave, empty }) {
  const [f, setF] = useState("All");
  const cats = ["All", ...new Set(alerts.map((a) => a.cat))];
  const shown = alerts.filter((a) => f === "All" || a.cat === f);
  const soon = alerts.flatMap((a) => a.dates).filter((d) => d.days <= 7).length;
  return (
    <ScrollView contentContainerStyle={s.pad}>
      <Text style={s.h1}>{title}</Text>
      {sub && <Text style={s.mute}>{sub}</Text>}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
        {cats.map((c) => <Chip key={c} label={c} on={f === c} onPress={() => setF(c)} />)}
      </ScrollView>
      {soon > 0 && <View style={[s.banner, s.rowc]}><I n="alarm-outline" c={C.amber} s={20} /><Text style={{ color: C.amber, fontWeight: "600", marginLeft: 8 }}>{soon} deadlines this week</Text></View>}
      {shown.length === 0 && <Text style={s.mute}>{empty}</Text>}
      {shown.map((a) => (
        <TouchableOpacity key={a.id} style={s.card} onPress={() => onOpen(a)}>
          <View style={s.between}><Text style={s.tag}>{a.cat}</Text><Text style={s.mute}>{a.time}</Text></View>
          <Text style={s.title}>{a.title}</Text>
          <Summary a={a} lang={lang} />
          <TouchableOpacity onPress={() => onSave(a.id)} style={[s.rowc, { marginTop: 10 }]}>
            <I n={saved.includes(a.id) ? "bookmark" : "bookmark-outline"} c={C.teal} />
            <Text style={{ color: C.teal, marginLeft: 6 }}>{saved.includes(a.id) ? "Saved" : "Save"}</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function Deadlines({ alerts, onOpen }) {
  const all = alerts.flatMap((a) => a.dates.map((d) => ({ ...d, a }))).sort((x, y) => x.days - y.days);
  return (
    <ScrollView contentContainerStyle={s.pad}>
      <Text style={s.h1}>Deadlines</Text>
      {all.length === 0 && <Text style={s.mute}>No upcoming deadlines for your topics.</Text>}
      {all.map((d, i) => (
        <TouchableOpacity key={i} style={[s.card, s.rowc, { marginTop: 12 }]} onPress={() => onOpen(d.a)}>
          <View style={[s.iconBox, { backgroundColor: C.amberBg }]}><I n="time-outline" c={C.amber} s={22} /></View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: C.amber, fontWeight: "700" }}>{d.days} days left</Text>
            <Text style={s.body}>{d.label}</Text><Text style={s.mute}>{d.a.title}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function Detail({ a, lang, reminded, onRemind, onBack }) {
  return (
    <ScrollView contentContainerStyle={s.pad}>
      <TouchableOpacity onPress={onBack} style={s.rowc}><I n="chevron-back" c={C.teal} /><Text style={{ color: C.teal }}>Back</Text></TouchableOpacity>
      <Text style={[s.tag, { marginTop: 12 }]}>{a.cat}</Text>
      <Text style={s.h1}>{a.title}</Text>
      <Text style={s.mute}>{a.source} · {a.time}</Text>
      <View style={[s.card, { marginTop: 16 }]}><Summary a={a} lang={lang} /></View>
      <Text style={s.label}>Key dates</Text>
      {a.dates.map((d, i) => (
        <View key={i} style={[s.card, s.between]}>
          <View style={s.rowc}><I n="calendar-outline" c={C.amber} /><Text style={[s.body, { marginLeft: 8 }]}>{d.label}</Text></View>
          <Text style={{ color: C.amber, fontWeight: "700" }}>{d.days} days</Text>
        </View>
      ))}
      <TouchableOpacity style={[s.btn, s.rowc, { justifyContent: "center" }]} onPress={() => Linking.openURL(a.url)}>
        <I n="open-outline" c="#fff" /><Text style={[s.btnT, { marginLeft: 8 }]}>Open official notice</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[s.btn, s.rowc, { justifyContent: "center", backgroundColor: reminded ? C.line : C.amber }]} onPress={onRemind}>
        <I n={reminded ? "checkmark-circle" : "notifications-outline"} c={reminded ? C.ink : "#fff"} />
        <Text style={[s.btnT, { marginLeft: 8 }, reminded && { color: C.ink }]}>{reminded ? "Reminder set" : "Remind me before deadline"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const TABS = [["Feed", "home"], ["Deadlines", "alarm"], ["Saved", "bookmark"], ["Sources", "options"]];

export default function App() {
  const [ready, setReady] = useState(false);
  const [catalog, setCatalog] = useState(LOCAL_CATALOG);
  const [prefs, setPrefs] = useState(null);
  const [tab, setTab] = useState("Feed");
  const [open, setOpen] = useState(null);
  const [alerts, setAlerts] = useState(SAMPLE);
  const [saved, setSaved] = useState([]);
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("nottam3");
        if (raw) { const d = JSON.parse(raw); setPrefs(d.prefs); setSaved(d.saved || []); setReminders(d.reminders || []); }
      } catch (e) {}
      if (API_URL) {
        try { setCatalog(await (await fetch(API_URL + "/catalog")).json()); } catch (e) {}
        try { setAlerts(await (await fetch(API_URL + "/alerts")).json()); } catch (e) {}
      }
      setReady(true);
    })();
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem("nottam3", JSON.stringify({ prefs, saved, reminders })).catch(() => {}); }, [prefs, saved, reminders, ready]);

  const flip = (list, set, id) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  if (!ready) return <View style={s.root} />;

  const followed = prefs ? Object.keys(prefs.subs || {}).length : 0;
  const mine = prefs ? alerts.filter((x) => { const sub = prefs.subs?.[x.src]; return sub && sub.topics.includes(x.topic) && (!x.course || !sub.course || x.course === sub.course); }) : [];
  const feedProps = { lang: prefs?.lang, saved, onOpen: setOpen, onSave: (id) => flip(saved, setSaved, id) };

  let body;
  if (!prefs || tab === "Sources") body = <Sources catalog={catalog} initial={prefs} onDone={(p) => { setPrefs(p); setTab("Feed"); }} />;
  else if (open) body = <Detail a={open} lang={prefs.lang} reminded={reminders.includes(open.id)} onRemind={() => flip(reminders, setReminders, open.id)} onBack={() => setOpen(null)} />;
  else if (tab === "Feed") body = <Feed {...feedProps} alerts={mine} title="Your feed" sub={"Following " + followed + " site" + (followed === 1 ? "" : "s")} empty="Nothing new for your topics yet. We will notify you." />;
  else if (tab === "Deadlines") body = <Deadlines alerts={mine} onOpen={setOpen} />;
  else body = <Feed {...feedProps} alerts={mine.filter((a) => saved.includes(a.id))} title="Saved" empty="Tap the bookmark on an alert to save it." />;

  return (
    <SafeAreaView style={s.root}>
      {body}
      {prefs && !open && (
        <View style={s.nav}>
          {TABS.map(([t, ic]) => (
            <TouchableOpacity key={t} onPress={() => setTab(t)} style={{ flex: 1, alignItems: "center", paddingVertical: 10 }}>
              <I n={tab === t ? ic : ic + "-outline"} c={tab === t ? C.teal : C.mute} s={22} />
              <Text style={{ fontSize: 11, color: tab === t ? C.teal : C.mute, marginTop: 2 }}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 },
  pad: { padding: 20, paddingBottom: 40 },
  h1: { fontSize: 24, fontWeight: "700", color: C.ink, marginTop: 4 },
  mute: { color: C.mute, fontSize: 13 },
  label: { marginTop: 20, marginBottom: 8, fontWeight: "600", color: C.ink },
  row: { flexDirection: "row", flexWrap: "wrap" },
  rowc: { flexDirection: "row", alignItems: "center" },
  chip: { flexDirection: "row", alignItems: "center", paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: C.line, backgroundColor: C.card, marginRight: 8, marginBottom: 8 },
  iconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.tealBg, alignItems: "center", justifyContent: "center" },
  btn: { backgroundColor: C.teal, padding: 16, borderRadius: 12, alignItems: "center", marginTop: 16 },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 15 },
  card: { backgroundColor: C.card, borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  banner: { backgroundColor: C.amberBg, padding: 12, borderRadius: 12, marginBottom: 12 },
  between: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tag: { color: C.teal, fontWeight: "700", fontSize: 12, textTransform: "uppercase" },
  title: { fontSize: 16, fontWeight: "700", color: C.ink, marginVertical: 4 },
  body: { fontSize: 14, color: C.ink, lineHeight: 21 },
  search: { backgroundColor: C.card, borderRadius: 12, borderWidth: 1, borderColor: C.line, paddingHorizontal: 12, paddingVertical: 8, marginTop: 14 },
  nav: { flexDirection: "row", backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.line },
});
