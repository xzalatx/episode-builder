/* أصول الحلقة 1: الأصوات المقفولة والموسيقى والمؤثرات والفيديو النهائي، محفوظة في مجلد ep1/ على الريبو وبتشتغل من الصفحة دي. */
(function () {
  'use strict';
  var E = window.__EPB; if (!E) return;
  var esc = E.esc;

  var BASE = 'ep1/';
  var F_VOICES = '1-voices_all.mp3';
  var F_MUSIC = '9-music_score.mp3';
  var F_SFX = '10-sfx_track.mp3';
  var F_PACK = '11-ep1_pack_full.tgz';
  var F_VIDEO = '1-tiktok_ep1_v1_vertical_v8_final-e7692a9e.mp4';
  var LINES = [{"shot":"s1","file":"s1","speaker":"narrator","ar":"ده كريم. خمسة وعشرين سنة. حياته بين الشغل والكنبة دي.","en":"This is Karim. Twenty-five. His whole life fits between work and this couch.","start":0.0,"dur":4.127},{"shot":"n1","file":"n1","speaker":"narrator","ar":"كريم اشترى موبايل مستعمل بسعر كويس. وفي وسط التطبيقات، لقى تطبيق مش بتاعه.","en":"Karim bought a used phone at a good price. And among the apps, he found one that was not his.","start":4.527,"dur":5.799},{"shot":"n2","file":"n2","speaker":"karim","ar":"تطبيق إيه ده؟ مين حاطه… لا، مش محتاجه.","en":"What is this app? Who put it here… no, I do not need it.","start":10.727,"dur":4.127},{"shot":"n3","file":"n3a","speaker":"narrator","ar":"بس بعد دقايق، الموبايل رن. والتطبيق رجع.","en":"But a few minutes later, his phone buzzed. And the app was back.","start":15.254,"dur":3.709},{"shot":"n3","file":"n3b","speaker":"karim","ar":"ألف جنيه؟! عشان أجاوب شاي ولا قهوة وأطلع صح؟!","en":"A thousand pounds? Just to answer tea or coffee, and get it right?!","start":19.363,"dur":3.788},{"shot":"s2","file":"s2","speaker":"narrator","ar":"فتحه… بدافع الفضول بس.","en":"He opened it… out of curiosity, nothing more.","start":23.551,"dur":2.691},{"shot":"s3","file":"s3","speaker":"game","ar":"اختار… القهوة ولا الشاي؟","en":"Choose… coffee or tea?","start":26.642,"dur":2.794},{"shot":"s4","file":"s4","speaker":"karim","ar":"قهوة. إيه الهبل ده.","en":"Coffee. What a joke.","start":29.836,"dur":1.802},{"shot":"s5","file":"s5","speaker":"narrator","ar":"تاني يوم، زميله واقف قدامه بكوبايتين.","en":"The next morning, his coworker stood in front of him with two cups.","start":32.038,"dur":3.004},{"shot":"s6","file":"s6","speaker":"karim","ar":"مستحيل…","en":"No way…","start":35.442,"dur":1.149},{"shot":"s15","file":"s15","speaker":"narrator","ar":"مصادفة؟ كريم قال لنفسه أيوه. لحد ما اللعبة سألت السؤال التاني.","en":"A coincidence? That is what Karim told himself. Until the game asked its second question.","start":36.992,"dur":5.486},{"shot":"s7","file":"s7","speaker":"game","ar":"بكرة… حد هيقع قدامك. تساعده ولا تمشي في طريقك؟","en":"Tomorrow… someone will fall in front of you. Help them, or walk away?","start":42.877,"dur":4.936},{"shot":"s8","file":"s8","speaker":"karim","ar":"أنا هساعده. وريني هتعمل إيه.","en":"Fine… I will help them. Show me what you have got.","start":48.213,"dur":2.273},{"shot":"s9","file":"s9","speaker":"narrator","ar":"وفعلاً وقع. عم حسن، جار قديم عمره سبعين سنة.","en":"And someone did fall. Uncle Hassan, an old neighbor, seventy years old.","start":50.886,"dur":4.833},{"shot":"s10","file":"s10","speaker":"narrator","ar":"كريم ساعده.","en":"Karim helped him.","start":56.119,"dur":1.149},{"shot":"s16","file":"s16","speaker":"narrator","ar":"بس الراجل مسك إيده… وقاله حاجة مخليتهوش ينام الليلة دي.","en":"But the old man grabbed his hand… and said something that kept him up that night.","start":57.668,"dur":4.676},{"shot":"s11","file":"s11","speaker":"hassan","ar":"إنت بتلعب اللعبة دي يا ابني؟","en":"Are you playing that game, son?","start":62.744,"dur":2.429},{"shot":"s12","file":"s12","speaker":"hassan","ar":"بطّلها قبل ما تسألك سؤال… متقدرش تختار فيه.","en":"Stop it… before it asks you a question you cannot choose in.","start":65.573,"dur":4.049},{"shot":"s13","file":"s13","speaker":"game","ar":"السؤال الجاي… عن حد قريب منك.","en":"The next question… is about someone close to you.","start":70.022,"dur":3.029},{"shot":"s14","file":"s14","speaker":"narrator","ar":"دلوقتي كريم واقف قدام الاختيار الحقيقي.","en":"Now Karim stands before the real choice.","start":73.451,"dur":2.926},{"shot":"s17","file":"s17","speaker":"narrator","ar":"إنتوا اللي هتقرروا. اختاروا واحد… ولا اتنين. والأغلبية هتحدد الحلقة الجاية.","en":"You decide. Pick one… or two. The majority decides the next episode.","start":76.777,"dur":5.956}];
  var ROLES = [{"k":"narrator","name":"الراوي","voice":"Mamdoh — Deep Egyptian Arabic Male voice","dir":"نص عادي","fx":"CL"},{"k":"game","name":"صوت اللعبة","voice":"Mamdoh (نفس الصوت)","dir":"نص عادي","fx":"GAME + CL"},{"k":"karim","name":"كريم (25)","voice":"Mawardy — Warm, Natural Egyptian","dir":"نص عادي","fx":"CL"},{"k":"hassan","name":"العم حسن (70)","voice":"Moncellence — Arabic Egyptian (Old)","dir":"تاجات v4 في أول السطر + تشكيل في s11","fx":"tremolo 6Hz + CL"}];
  var LOCKTEXT = "# القرار - Voice lock (all 10 episodes)\nEditor settings (defaults): Stability 50%, Similarity 75%, Clone strength 0, Language Auto, MP3 44.1k 128kbps.\nProvider: ElevenLabs (user's free-plan account, voices added to My Voices via \"Use\"), model Eleven v4, text in plain Egyptian Arabic.\nVoice IDs: not captured (voices were picked in the web UI, ids are not exposed there). Lock by exact library name below; each is in the account's My Voices.\n\n| Role | ElevenLabs voice | Direction in text | Post filter (ffmpeg, src/prep_vo6.py) |\n|---|---|---|---|\n| Narrator | Mamdoh - Deep Egyptian Arabic Male voice | plain text | CL |\n| Game / app voice | Mamdoh (same voice) | plain text | GAME: highpass 200, lowpass 4500, acrusher bits=10 mix=0.25, aecho 0.8:0.6:25:0.25, tremolo 30 Hz d=0.12, then CL |\n| Karim (25) | Mawardy - Warm, Natural Egyptian | plain text | CL |\n| Amm Hassan (70) | Moncellence - Clear, and Masculine (Arabic Egyptian, \"Old\") | v4 tags at line start: [trembling elderly man] + tashkeel text for s11 (إنتَ بتِلعب اللعبة دي يا ابني؟), [whispering in fear, breathless, old man] for s12. Heavier tags made the voice change the words, avoid. ALWAYS transcribe each take and compare with the script line. | tremolo 6 Hz d=0.15 (no pitch change), then CL |\n\nCL (all voices): highpass 100, EQ +3 dB @3 kHz (q 1.2), compressor thr -24 dB ratio 3 attack 5 release 80. Then loudness: mean volume to -19 dB, limiter 0.89, fades 0.05 in / 0.1 out.\nRejected: old Sattar + pitch 0.88 for Hassan (replaced by Moncellence).\nNew characters: add a new row here, pick the voice in the same account, never reuse these four voices for another character.\nRaw takes: alkarar_ep1/vo_raw/. Editable pipeline: alkarar_ep1/src/prep_vo6.py.\nCaveat: free-plan library voices, no commercial license.\n";
  var SPK = { narrator: { n: 'الراوي', c: 'var(--accent)' }, karim: { n: 'كريم', c: 'var(--accent2)' }, hassan: { n: 'العم حسن', c: 'var(--accent3)' }, game: { n: 'صوت اللعبة', c: 'var(--warn)' } };
  var CL = 'highpass=f=100,equalizer=f=3000:t=q:w=1.2:g=3,acompressor=threshold=-24dB:ratio=3:attack=5:release=80';
  var GAME = 'highpass=f=200,lowpass=f=4500,acrusher=bits=10:mix=0.25:mode=log,aecho=0.8:0.6:25:0.25,tremolo=f=30:d=0.12';

  var VA = null, VT = null, PLAYING = -1;
  function paint() {
    var rows = document.querySelectorAll('[data-ep1-row]');
    for (var k = 0; k < rows.length; k++) {
      var on = +rows[k].getAttribute('data-ep1-row') === PLAYING;
      rows[k].style.borderColor = on ? 'var(--accent2)' : 'var(--line)';
      var b = rows[k].querySelector('[data-act="ep1-play"]');
      if (b) b.textContent = on ? '■' : '▶';
    }
  }
  function stopVoice() { if (VT) { clearTimeout(VT); VT = null; } if (VA) { try { VA.pause(); } catch (e) {} } PLAYING = -1; }
  function playLine(i) {
    var L = LINES[i]; if (!L) return;
    if (!VA) VA = new Audio(BASE + F_VOICES);
    stopVoice();
    try { VA.currentTime = Math.max(0, L.t); } catch (e) {}
    PLAYING = i;
    var p = VA.play();
    if (p && p.catch) p.catch(function () { E.toast('المتصفح منع التشغيل، دوس تاني'); });
    VT = setTimeout(function () { try { VA.pause(); } catch (e) {} PLAYING = -1; paint(); }, Math.max(500, (L.d + 0.15) * 1000));
    paint();
  }

  var MUS = {};
  function stopOthers(key) {
    Object.keys(MUS).forEach(function (k) {
      if (k !== key && MUS[k] && !MUS[k].paused) {
        MUS[k].pause();
        var o = document.querySelector('[data-act="ep1-trk"][data-k="' + k + '"]');
        if (o) o.textContent = '▶ شغّل';
      }
    });
  }
  function toggleTrack(key, btn) {
    var a = MUS[key];
    if (!a) { a = MUS[key] = new Audio(BASE + key); }
    if (!a.paused) { a.pause(); btn.textContent = '▶ شغّل'; return; }
    stopOthers(key);
    if (a.duration && a.currentTime > a.duration - 0.4) a.currentTime = 0;
    var p = a.play();
    if (p && p.then) p.then(function () { btn.textContent = '❚❚ وقّف'; }).catch(function () { E.toast('المتصفح منع التشغيل'); });
  }

  var trk = function (file, dl, title, sub, mb) {
    return '<div class="rowbtns" style="align-items:center;border:1px solid var(--line);border-radius:11px;background:var(--panel2);padding:10px;margin-bottom:8px">' +
      '<button class="b" data-act="ep1-trk" data-k="' + file + '" style="min-width:78px;border:1px solid var(--line2);border-radius:8px;background:var(--panel3);color:var(--text);padding:6px 10px;font-size:12.5px">▶ شغّل</button>' +
      '<span><b>' + title + '</b> <span class="mini">' + sub + ' · ' + mb + '</span></span>' +
      '<a class="mini" style="margin-inline-start:auto;color:var(--accent2)" href="' + BASE + file + '" download="' + dl + '">نزّل</a></div>';
  };

  E.views.ep1assets = function () {
    var rows = LINES.map(function (L, i) {
      var sp = SPK[L.sp] || { n: L.sp, c: 'var(--muted)' };
      return '<div data-ep1-row="' + i + '" style="display:flex;gap:10px;align-items:flex-start;padding:9px 10px;border:1px solid var(--line);border-radius:11px;background:var(--panel2);margin-bottom:6px">' +
        '<button data-act="ep1-play" data-i="' + i + '" style="min-width:34px;height:30px;border:1px solid var(--line2);border-radius:8px;background:var(--panel3);color:var(--text);font-size:12px">▶</button>' +
        '<div style="flex:1;min-width:0">' +
          '<div style="display:flex;gap:8px;align-items:baseline;margin-bottom:3px;flex-wrap:wrap">' +
            '<span class="mini" dir="ltr">' + esc(L.s) + ' · ' + esc(L.f) + '</span>' +
            '<span style="font-size:11.5px;color:' + sp.c + ';font-weight:700">' + esc(sp.n) + '</span>' +
            '<span class="mini">' + L.d.toFixed(1) + 's</span>' +
          '</div>' +
          '<div style="font-size:13px;line-height:1.55">' + esc(L.ar) + '</div>' +
          '<div class="mini" dir="ltr" style="text-align:left;margin-top:2px">' + esc(L.en) + '</div>' +
        '</div></div>';
    }).join('');

    var roleRows = ROLES.map(function (r) {
      return '<tr><td style="padding:7px 8px;border-bottom:1px solid var(--line)"><b>' + esc(r.name) + '</b></td>' +
        '<td style="padding:7px 8px;border-bottom:1px solid var(--line)" dir="ltr">' + esc(r.voice) + '</td>' +
        '<td style="padding:7px 8px;border-bottom:1px solid var(--line);font-size:12px">' + esc(r.dir) + '</td>' +
        '<td style="padding:7px 8px;border-bottom:1px solid var(--line);font-size:11.5px" dir="ltr">' + esc(r.fx) + '</td></tr>';
    }).join('');

    return '<div class="hero"><span class="eyebrow">أرشيف</span><h1>أصول الحلقة 1<span class="accentdot">.</span></h1>' +
      '<p>كل حاجة اتعملت بيها الحلقة الأولى محفوظة هنا على الموقع: الفيديو النهائي، الأصوات المقفولة، الموسيقى والمؤثرات، سطور الحلقة، والتراخيص. الحلقات الجاية بتبدأ من الصفحة دي.</p>' +
      '<div class="meta"><span>النسخة النهائية v8 · 1080×1920</span><span>108.04 ثانية قبل الكارت · 20 لقطة</span><span>' + LINES.length + ' سطر صوت</span><span>4 أدوار صوتية</span></div></div>' +

      '<section class="sec"><div class="sec-head"><h2>الفيديو النهائي</h2><span class="hint">v8 · الاختيارات بقت ١/٢ بدل أ/ب، والبقع البيضا اتصلحت</span><span class="spacer"></span>' +
        '<a class="b on" style="text-decoration:none" href="' + BASE + F_VIDEO + '" download="tiktok_ep1_v1_vertical_v8_final.mp4">نزّل الفيديو</a></div>' +
        '<div class="card" style="padding:8px"><video controls preload="metadata" playsinline style="width:100%;max-width:340px;border-radius:10px;display:block;margin:0 auto" src="' + BASE + F_VIDEO + '"></video><div class="mini" style="margin-top:6px;text-align:center">سطر s17 اتسجل من جديد بنسخة ١/٢ (٥.٩٦ ثانية) ومحفوظ في الأرشيف. الفيديو v8 نفسه لسه بصوت s17 القديم (أ/ب) لحد ما يتعمل رندر جديد، ولقطة s17 بقت ٧.٢٦ ثانية.</div></div></section>' +

      '<section class="sec"><div class="sec-head"><h2>الأصوات المقفولة</h2><span class="hint">القفل بالاسم بالظبط في مكتبة الحساب، مش بالـ ID</span><span class="spacer"></span>' +
        '<button class="b on" data-act="ep1-copylock">انسخ القفل كامل</button></div>' +
        '<div class="card" style="padding:0;overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr style="background:var(--panel3)">' +
        '<th style="text-align:right;padding:8px">الدور</th><th style="text-align:right;padding:8px">صوت ElevenLabs</th><th style="text-align:right;padding:8px">الاتجاه في النص</th><th style="text-align:right;padding:8px">الفلتر بعد التوليد</th></tr></thead><tbody>' +
        roleRows + '</tbody></table></div>' +
        '<div class="card" style="margin-top:10px"><h3>إعدادات المحرر</h3><div class="sub">Stability 50% · Similarity 75% · Clone strength 0 · Language Auto · MP3 44.1k 128kbps · موديل Eleven v4 · نص عادي بمصري</div>' +
        '<h3 style="margin-top:10px">سلسلة الفلتر المشتركة (CL)</h3><div class="mini" dir="ltr" style="background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:8px;margin:6px 0;word-break:break-all">' + esc(CL) + '</div>' +
        '<h3>فلتر صوت اللعبة</h3><div class="mini" dir="ltr" style="background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:8px;margin:6px 0;word-break:break-all">' + esc(GAME) + ' + CL</div>' +
        '<div class="rowbtns" style="margin-top:8px"><button class="b" data-act="ep1-copycl">انسخ CL</button><button class="b" data-act="ep1-copygame">انسخ فلتر اللعبة</button></div>' +
        '<div class="mini" style="margin-top:8px">لما تزوّد شخصية جديدة: سطر جديد في القفل، صوت جديد من نفس الحساب، وممنوع تعيد استخدام الأربعة دول لشخصية تانية.</div></div></section>' +

      '<section class="sec"><div class="sec-head"><h2>سطور الحلقة</h2><span class="hint">دوس ▶ يسمّعك السطر بصوته من ملف الأصوات المحفوظ</span></div>' + rows + '</section>' +

      '<section class="sec"><div class="sec-head"><h2>الموسيقى والمؤثرات</h2><span class="hint">مولّدة بكود جوه المشروع، مش موسيقى من طرف تالت</span></div>' +
        trk(F_MUSIC, 'music_score.mp3', 'سكور الحلقة', '120 ثانية · 192kbps', '2.5MB') +
        trk(F_SFX, 'sfx_track.mp3', 'تراك المؤثرات', '120 ثانية · 192kbps', '2.5MB') +
        '<div class="mini">السكور والمؤثرات بيتولّدوا من tools/make_score_v6.py اللي في الحزمة، فأي حلقة جاية تعيد التوليد أو تمدد نفس المقام.</div></section>' +

      '<section class="sec"><div class="sec-head"><h2>الملفات</h2><span class="hint">كلها على الريبو في مجلد ep1/</span></div><div class="card">' +
        '<div class="rowbtns" style="align-items:center;margin-bottom:8px"><a class="b on" style="text-decoration:none" href="' + BASE + F_PACK + '" download="ep1_pack_full.tgz">نزّل الحزمة الكاملة (5MB)</a><span class="mini">الأصوات سطر سطر، voice_lock_final.md، السكريبت، timeline.json، الترجمة عربي/إنجليزي، endcard.ass، فونت Lalezar، سكريبتات البناء، والووترمارك.</span></div>' +
        '<div class="rowbtns" style="align-items:center;margin-bottom:8px"><a class="b" style="text-decoration:none" href="' + BASE + F_VOICES + '" download="voices_all.mp3">voices_all.mp3</a><span class="mini">كل سطور الحلقة في ملف واحد بالترتيب، 83.1 ثانية.</span></div>' +'<div class="rowbtns" style="align-items:center;margin-bottom:8px"><a class="b" style="text-decoration:none" href="' + BASE + '2-s17_12-e29f9ea2.mp3" download="s17_take_1-2.mp3">s17_take_1-2.mp3</a><span class="mini">سطر s17 الجديد لوحده (نسخة ١/٢، ٥.٩٦ ثانية) — ده اللي جوه voices_all.</span></div>' +
        '<div class="mini">الترجمة والسكريبت الجاهزين بيتولّدوا من حالة الموقع في صفحة <button class="b" data-act="view" data-v="pack15" style="border:1px solid var(--line2);border-radius:8px;padding:3px 8px;font-size:12px">حزمة الحلقة</button>.<br>أسماء الملفات على الريبو بيسبقها رقم من رفع GitHub، مش جزء من الاسم.</div></div></section>' +

      '<section class="sec"><div class="sec-head"><h2>التراخيص والاعتمادات</h2><span class="hint">تتراجع قبل نشر أي حلقة</span></div>' +
        '<div class="card" style="border-color:var(--bad);margin-bottom:10px"><h3 style="color:var(--bad)">تحذير: أصوات الخطة المجانية</h3><div style="font-size:13px;line-height:1.6">أصوات ElevenLabs دي من مكتبة الخطة المجانية، والترخيص بيقول إنها مش للاستخدام التجاري. الحلقة 1 اتنشرت بالصوت ده، فلازم يتحسم قبل ما القناة تتفعّل مونيتايزيشن: خطة مدفوعة، أو صوت مرخّص، أو المحتوى يفضل غير مربّح.</div></div>' +
        '<div class="card" style="margin-bottom:10px"><h3 style="color:var(--warn)">كريدت إجباري في كل كابشن</h3><div style="font-size:13px">الخطة المجانية بتشترط كلمة <span dir="ltr">elevenlabs.io</span> في الكابشن. سطر الحلقة 1: <span class="mini" dir="ltr">Voice: elevenlabs.io</span></div></div>' +
        '<div class="card"><h3 style="color:var(--ok)">اللي مش محتاج ترخيص</h3><div style="font-size:13px;line-height:1.7">فونت Lalezar برخصة OFL ومجاني. الموسيقى والمؤثرات مولّدة بكود جوه المشروع. الووترمارك شغلنا. الصور اتولّدت بأدوات مجانية، وشروط كل أداة محتاجة مراجعة لوحدها قبل النشر التجاري.</div></div></section>' +

      '<section class="sec" style="border-bottom:0"><div class="sec-head"><h2>الحلقة 2 من هنا</h2></div><div class="card"><div style="font-size:13px;line-height:1.9">' +
        '1 · اتأكد في صفحة الأصوات إن كل شخصية لسه على صوتها المقفول، وأي شخصية جديدة تاخد صوت جديد.<br>' +
        '2 · استخدم نفس الستايل والوصف الثابت من مرجع الشخصيات، وممنوعات البرومبت زي ما هي.<br>' +
        '3 · الموسيقى والمؤثرات: نفس ملف السكور كأساس، وأي إضافة تتولّد بكود وتتحفظ هنا كمان.<br>' +
        '4 · بعد ما تخلص الحلقة، حط ملفاتها في مجلد جديد بنفس الشكل ده عشان السلسلة تفضل كاملة.</div></div></section>';
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act'); if (a.indexOf('ep1-') !== 0) return;
    if (a === 'ep1-play') { var i = +b.getAttribute('data-i'); if (i === PLAYING) { stopVoice(); paint(); } else playLine(i); }
    else if (a === 'ep1-trk') toggleTrack(b.getAttribute('data-k'), b);
    else if (a === 'ep1-copylock') E.copyText(LOCKTEXT, 'القفل اتنسخ');
    else if (a === 'ep1-copycl') E.copyText(CL, 'سلسلة CL اتنسخت');
    else if (a === 'ep1-copygame') E.copyText(GAME + ',' + CL, 'فلتر اللعبة اتنسخ');
  });

  E.NAV.push({ id: 'ep1assets', label: 'أصول الحلقة 1' });
  E.render();
})();
