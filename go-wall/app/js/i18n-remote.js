/* Goaaal — Arabic layer for the pairing, VAR camera and live-viewer panels.
   Those panels are written in English; when the page language is Arabic this file translates their
   text (and alert/confirm/prompt dialogs) so an Arabic page never shows English UI text.
   English mode restores the original strings. Phrases are replaced longest-first, so messages that
   are built from several pieces ("Camera 2 connected with sound. …") translate piece by piece. */
(() => {
  'use strict';
  const PHRASES = [
    ['Goaaal · Two devices', 'جووول · جهازان'],
    ['Open this same page on both devices, connected to the same Wi-Fi. Choose a role below.', 'افتح هذه الصفحة نفسها على الجهازين وهما على شبكة الواي فاي نفسها، ثم اختر الدور من الأسفل.'],
    ['Display', 'شاشة العرض'], ['Controller', 'جهاز التحكم'], ['Live Match Viewer', 'مشاهد المباراة المباشرة'],
    ['Clock', 'الساعة'], ['Undo', 'تراجع'],
    ['+1 Team 1', '+1 الفريق 1'], ['+1 Team 2', '+1 الفريق 2'], ['−1 Team 1', '−1 الفريق 1'], ['−1 Team 2', '−1 الفريق 2'],
    ['Commentator ON/OFF', 'تشغيل/إيقاف المعلق'], ['Test commentator', 'تجربة المعلق'], ['Commentator', 'المعلق'], ['Sound', 'الصوت'],
    ['Open pairing link', 'فتح رابط الاقتران'],
    ['Match controls', 'التحكم بالمباراة'], ['Reset match', 'تصفير المباراة'],
    ['Clock & periods', 'الساعة والأشواط'], ['Clock & quarters', 'الساعة والأرباع'],
    ['Pause', 'إيقاف مؤقت'], ['Start', 'بدء'],
    ['−1 minute', '−1 دقيقة'], ['+1 minute', '+1 دقيقة'],
    ['First half', 'الشوط الأول'], ['Half-time', 'استراحة بين الشوطين'], ['Second half', 'الشوط الثاني'], ['Full time', 'نهاية المباراة'],
    ['Period', 'الشوط'], ['Reset 30 min', 'إعادة 30 دقيقة'], ['Next half', 'الشوط التالي'],
    ['Clock (mm:ss)', 'الساعة (د:ث)'], ['Set clock', 'ضبط الساعة'],
    ['Use mm:ss for the clock', 'اكتب الساعة بصيغة د:ث'],
    ['Team ', 'الفريق '], ['Name', 'الاسم'], ['Color', 'اللون'],
    ['Goal +1', 'هدف +1'], ['Goal −1', 'هدف −1'],
    ['Fouls', 'أخطاء'], ['Yellow cards', 'بطاقات صفراء'], ['Red cards', 'بطاقات حمراء'],
    ['Timeout (', 'وقت مستقطع (متبقي '], [' left)', ')'],
    ['Handball penalty', 'إيقاف'], ['2-minute penalty', 'إيقاف دقيقتين'], ['Penalty ', 'إيقاف '], ['Remove', 'إزالة'],
    ['Volleyball options', 'خيارات الكرة الطائرة'], ['Basketball options', 'خيارات كرة السلة'], ['Tennis options', 'خيارات التنس'],
    ['Best of', 'أفضل من'], ['Sets ', 'المجموعات '],
    ['New volleyball match', 'مباراة كرة طائرة جديدة'], ['New tennis match', 'مباراة تنس جديدة'],
    ['Point +1', 'نقطة +1'], ['Point −1', 'نقطة −1'], ['Points +', 'نقاط +'], ['Points −', 'نقاط −'], ['Set server', 'تحديد المُرسِل'],
    ['No advantage', 'بدون أفضلية'], ['Player ', 'اللاعب '],
    ['Reset quarter', 'إعادة الربع'], ['Next quarter', 'الربع التالي'], ['Quarter length', 'مدة الربع'], [' min', ' د'],
    ['Quarter ', 'الربع '], ['Overtime ', 'وقت إضافي '], ['Possession', 'الاستحواذ'], ['Timeout', 'وقت مستقطع'],
    ['Set players', 'تحديد عدد اللاعبين'], ['Players', 'اللاعبون'], ['Clear touch', 'مسح اللمسة'], ['New game', 'لعبة جديدة'],
    ['Last touch:', 'آخر لمسة:'], ['None', 'لا أحد'], ['Eliminated', 'مُستبعد'], ['Touch', 'لمسة'],
    ['Volley +5', 'ضربة طائرة +5'], ['Double kick +30', 'ركلة مزدوجة +30'], ['Bicycle +30', 'مقصّية +30'], ['Goal +1', 'هدف +1'],
    ['Start a new Thirty game?', 'بدء لعبة ثلاثين جديدة؟'], ['Start a new match?', 'بدء مباراة جديدة؟'],
    ['Pairing library unavailable. Check internet connection.', 'مكتبة الاقتران غير متوفرة. تحقق من الاتصال بالإنترنت.'],
    ['Pairing error:', 'خطأ في الاقتران:'], ['Refresh both devices and retry.', 'حدّث الصفحة على الجهازين وحاول مجددًا.'],
    ['Signaling interrupted. Reconnecting…', 'انقطعت الإشارة. جارٍ إعادة الاتصال…'],
    ['Controller connected. Keep this screen open.', 'تم ربط جهاز التحكم. أبقِ هذه الشاشة مفتوحة.'],
    ['Paired! Control the scoreboard below.', 'تم الاقتران! تحكّم باللوحة من الأسفل.'],
    ['Connection lost. Retrying…', 'انقطع الاتصال. جارٍ إعادة المحاولة…'],
    ['Connection error. Check that both devices are on the same Wi-Fi.', 'خطأ في الاتصال. تأكد أن الجهازين على شبكة الواي فاي نفسها.'],
    ['Creating display session…', 'جارٍ إنشاء جلسة العرض…'],
    ['Pairing code:', 'رمز الاقتران:'], ['· Scan the QR to connect the controller.', '· امسح رمز QR لربط جهاز التحكم.'],
    ['Goaaal code:', 'رمز جووول:'], ['Scan to connect', 'امسح للاتصال'],
    ['Display pairing code:', 'رمز اقتران الشاشة:'], ['Preparing connection', 'جارٍ تجهيز الاتصال'],
    ['Enter the 8-digit code shown on the display.', 'أدخل الرمز المكوّن من 8 أرقام الظاهر على الشاشة.'],
    ['Enter the same 8-digit code shown on the display.', 'أدخل رمز الأرقام الثمانية نفسه الظاهر على الشاشة.'],
    ['Enter the 8-digit display pairing code:', 'أدخل رمز اقتران الشاشة المكوّن من 8 أرقام:'],
    ['Enter the 8-digit code from the Goaaal controller.', 'أدخل الرمز المكوّن من 8 أرقام من جهاز تحكم جووول.'],
    ['Enter the code from the Goaaal controller.', 'أدخل الرمز من جهاز تحكم جووول.'],
    ['8-digit code', 'رمز من 8 أرقام'],
    ['Connecting…', 'جارٍ الاتصال…'], ['Connect to the display first.', 'اتصل بالشاشة أولًا.'],
    ['Not paired yet. Enter the display code and wait for “Paired!”', 'لم يتم الاقتران بعد. أدخل رمز الشاشة وانتظر ظهور «تم الاقتران!»'],
    ['VAR · Camera & microphone', 'حكم الفيديو VAR · الكاميرا والميكروفون'],
    ['Choose Controller on the phone first.', 'اختر «جهاز التحكم» على الهاتف أولًا.'],
    ['Connect extra phones as cameras. Camera feeds stay in the controller for review.', 'اربط هواتف إضافية كاميرات. تبقى لقطات الكاميرات في جهاز التحكم للمراجعة.'],
    ['To show the actual match on Retro TV or another screen, open Live Match Viewer there and enter this session code. Select a camera using its', 'لعرض المباراة الفعلية على شاشة ريترو أو أي شاشة أخرى، افتح مشاهد المباراة المباشرة هناك وأدخل رمز هذه الجلسة. اختر الكاميرا بزر'],
    ['Send live match', 'إرسال المباراة المباشرة'],
    ['Record whole match (all cameras)', 'تسجيل المباراة كاملة (كل الكاميرات)'], ['Stop recording', 'إيقاف التسجيل'],
    ['Save all camera recordings (ZIP)', 'حفظ تسجيلات الكاميرات كلها (ZIP)'],
    ['Recordings are kept temporarily on this controller until downloaded. Keep it open, and save before closing.', 'تُحفظ التسجيلات مؤقتًا على جهاز التحكم هذا حتى تنزيلها. أبقِه مفتوحًا واحفظ قبل الإغلاق.'],
    ['Instant replays are kept only in this browser tab (latest completed 15-second segment per camera). They are deleted on refresh or close. Use Save replay to keep a copy.', 'تُحفظ الإعادات الفورية في تبويب المتصفح هذا فقط (آخر مقطع مكتمل مدته 15 ثانية لكل كاميرا). تُحذف عند التحديث أو الإغلاق. استخدم «حفظ الإعادة» للاحتفاظ بنسخة.'],
    ['Start live announcement', 'بدء إعلان صوتي مباشر'], ['Stop announcement', 'إيقاف الإعلان'],
    ['Allow microphone access on the controller to speak through the display device.', 'اسمح بالوصول إلى الميكروفون على جهاز التحكم للتحدث عبر جهاز العرض.'],
    ['Goaaal · Live Match Viewer', 'جووول · مشاهد المباراة المباشرة'],
    ['Live camera video and sound. No scoreboard.', 'فيديو وصوت الكاميرا المباشرة. بدون لوحة نتائج.'],
    ['Match code', 'رمز المباراة'], ['Connect to live match', 'الاتصال بالمباراة المباشرة'], ['Tap for sound', 'اضغط لتشغيل الصوت'],
    ['Camera device: choose Start Camera and allow camera and microphone access. Keep this page open.', 'جهاز الكاميرا: اختر «بدء الكاميرا» واسمح بالوصول إلى الكاميرا والميكروفون. أبقِ هذه الصفحة مفتوحة.'],
    ['Camera name', 'اسم الكاميرا'], ['Start camera', 'بدء الكاميرا'], ['Switch camera', 'تبديل الكاميرا'],
    ['Sound on', 'الصوت مفعّل'], ['No microphone', 'لا يوجد ميكروفون'], ['Sound muted', 'الصوت مكتوم'],
    ['Enable announcement audio', 'تفعيل صوت الإعلانات'], ['Tap to enable announcement audio', 'اضغط لتفعيل صوت الإعلانات'],
    ['Tap to hear announcements', 'اضغط لسماع الإعلانات'],
    ['Nothing recorded yet.', 'لا يوجد تسجيل بعد.'], ['Goaaal recording', 'تسجيل جووول'],
    ['Recording not supported:', 'التسجيل غير مدعوم:'], ['Connect at least one camera first.', 'اربط كاميرا واحدة على الأقل أولًا.'],
    ['Recording each connected camera. Save the recordings before closing the controller.', 'جارٍ تسجيل كل كاميرا متصلة. احفظ التسجيلات قبل إغلاق جهاز التحكم.'],
    ['Recording stopped. Download your files to keep them.', 'توقف التسجيل. نزّل ملفاتك للاحتفاظ بها.'],
    ['Stop the match recording first.', 'أوقف تسجيل المباراة أولًا.'],
    ['ZIP export unavailable. Use each camera’s Save match button.', 'تصدير ZIP غير متاح. استخدم زر «حفظ المباراة» في كل كاميرا.'],
    ['Preparing your camera recordings…', 'جارٍ تجهيز تسجيلات الكاميرات…'],
    ['ZIP downloaded. Extract it to view a separate video from every connected camera.', 'تم تنزيل ملف ZIP. فكّ الضغط لمشاهدة فيديو منفصل لكل كاميرا متصلة.'],
    ['Could not export recordings:', 'تعذّر تصدير التسجيلات:'],
    ['Open Live Match Viewer (video + sound)', 'فتح مشاهد المباراة المباشرة (فيديو + صوت)'], ['VAR Camera', 'كاميرا VAR'],
    ['Viewer call unavailable', 'اتصال المشاهد غير متاح'],
    ['Live match viewer connection failed. Reconnect viewer if needed.', 'فشل اتصال مشاهد المباراة المباشرة. أعد ربط المشاهد عند الحاجة.'],
    ['Could not share live match:', 'تعذّرت مشاركة المباراة المباشرة:'],
    ['Camera is not ready.', 'الكاميرا غير جاهزة.'], ['Sending live match', 'جارٍ إرسال المباراة المباشرة'],
    ['Live match camera selected:', 'تم اختيار كاميرا المباراة المباشرة:'], ['Unnamed camera', 'كاميرا بلا اسم'],
    ['Show on display', 'عرض على الشاشة'], ['Broadcast stopped.', 'توقف البث.'],
    ['Pair the controller with the display first.', 'اربط جهاز التحكم بالشاشة أولًا.'],
    ['Pair the controller with the scoreboard first.', 'اربط جهاز التحكم باللوحة أولًا.'],
    ['Select a recorded replay first.', 'اختر إعادة مسجّلة أولًا.'], ['Stop display broadcast', 'إيقاف البث على الشاشة'],
    ['Showing replay on display.', 'تُعرض الإعادة على الشاشة.'], ['Could not send replay:', 'تعذّر إرسال الإعادة:'],
    ['Display connection not ready', 'اتصال الشاشة غير جاهز'], ['Broadcast connection lost.', 'انقطع اتصال البث.'],
    ['Showing live camera on display.', 'تُعرض الكاميرا المباشرة على الشاشة.'], ['Broadcast failed:', 'فشل البث:'],
    ['Selected live match camera disconnected. Select another camera.', 'انقطع اتصال كاميرا المباراة المباشرة المختارة. اختر كاميرا أخرى.'],
    ['Replay last 15 sec', 'إعادة آخر 15 ثانية'], ['Save replay', 'حفظ الإعادة'], ['Save match', 'حفظ المباراة'],
    ['Live', 'مباشر'], ['Remove camera', 'إزالة الكاميرا'], [' from VAR?', ' من VAR؟'], [' removed from VAR.', ' أُزيلت من VAR.'],
    [': replay recording failed. Live video is still available.', ': فشل تسجيل الإعادة. ما زال الفيديو المباشر متاحًا.'],
    [': recording not supported on this device.', ': التسجيل غير مدعوم على هذا الجهاز.'],
    [': this browser does not support video recording.', ': هذا المتصفح لا يدعم تسجيل الفيديو.'],
    ['Full-match recording error on ', 'خطأ في تسجيل المباراة كاملة على '],
    ['No replay ready yet.', 'لا توجد إعادة جاهزة بعد.'], ['Replay download failed:', 'فشل تنزيل الإعادة:'],
    ['Replay is not ready yet. The first complete clip takes about 15 seconds.', 'الإعادة غير جاهزة بعد. يستغرق أول مقطع كامل نحو 15 ثانية.'],
    ['Playback blocked or unsupported on this browser. Use Live to return to the camera.', 'التشغيل محظور أو غير مدعوم في هذا المتصفح. اضغط «مباشر» للعودة إلى الكاميرا.'],
    ['Connect the controller to the display to share its pairing code.', 'اربط جهاز التحكم بالشاشة لمشاركة رمز الاقتران.'],
    ['PeerJS is unavailable. Internet is required for pairing.', 'مكتبة PeerJS غير متوفرة. يلزم الإنترنت للاقتران.'],
    ['Display and camera code:', 'رمز الشاشة والكاميرا:'], ['Match code:', 'رمز المباراة:'],
    ['Live Match Viewer · Retro TV', 'مشاهد المباراة المباشرة · ريترو TV'],
    ['Scan the QR code on another phone to add a camera.', 'امسح رمز QR على هاتف آخر لإضافة كاميرا.'],
    ['Camera pairing signaling disconnected. Retrying…', 'انقطعت إشارة اقتران الكاميرا. جارٍ إعادة المحاولة…'],
    ['Camera connection error:', 'خطأ في اتصال الكاميرا:'], ['Camera connection issue:', 'مشكلة في اتصال الكاميرا:'],
    ['Camera connection interrupted. Reconnecting in', 'انقطع اتصال الكاميرا. إعادة الاتصال خلال'], ['seconds…', 'ثوانٍ…'],
    ['Camera pairing library unavailable.', 'مكتبة اقتران الكاميرا غير متوفرة.'],
    ['Camera connected to controller.', 'تم ربط الكاميرا بجهاز التحكم.'],
    ['Camera removed by controller. Select Start Camera to join again.', 'أزال جهاز التحكم الكاميرا. اختر «بدء الكاميرا» للانضمام مجددًا.'],
    ['Connecting camera to controller…', 'جارٍ ربط الكاميرا بجهاز التحكم…'], ['Connecting camera…', 'جارٍ ربط الكاميرا…'],
    ['Microphone unavailable: sending video without sound.', 'الميكروفون غير متاح: يُرسل الفيديو بدون صوت.'],
    ['Camera permission or connection failed:', 'فشل إذن الكاميرا أو الاتصال:'],
    ['Announcement connection ended. Tap Start to try again.', 'انتهى اتصال الإعلان. اضغط «بدء» للمحاولة مجددًا.'],
    ['Announcement connection error:', 'خطأ في اتصال الإعلان:'], ['network issue', 'مشكلة في الشبكة'],
    ['. Check that the display is connected and audio is enabled.', '. تأكد أن الشاشة متصلة وأن الصوت مفعّل.'],
    ['Microphone announcement is live on the scoreboard.', 'الإعلان بالميكروفون يُبثّ الآن على اللوحة.'],
    ['Microphone failed:', 'فشل الميكروفون:'], ['Announcement stopped.', 'توقف الإعلان.'],
    ['WebRTC pairing is unavailable. Check the internet connection.', 'اقتران WebRTC غير متاح. تحقق من الاتصال بالإنترنت.'],
    ['Connecting to the live match…', 'جارٍ الاتصال بالمباراة المباشرة…'],
    ['Connected. Waiting for the controller to select a live camera.', 'تم الاتصال. بانتظار أن يختار جهاز التحكم كاميرا مباشرة.'],
    ['Connected. Select a camera on the controller.', 'تم الاتصال. اختر كاميرا من جهاز التحكم.'],
    ['Waiting for ', 'بانتظار بث '], [' stream…', '…'],
    ['Controller disconnected. Press Connect to retry.', 'انقطع اتصال جهاز التحكم. اضغط «اتصال» لإعادة المحاولة.'],
    ['Cannot contact controller. Check the match code and network.', 'تعذّر الاتصال بجهاز التحكم. تحقق من رمز المباراة والشبكة.'],
    ['. Check match code or try again.', '. تحقق من رمز المباراة أو حاول مجددًا.'],
    ['LIVE MATCH (this camera has no sound)', 'مباراة مباشرة (هذه الكاميرا بلا صوت)'],
    ['LIVE MATCH · tap 🔊 for sound', 'مباراة مباشرة · اضغط 🔊 للصوت'], ['LIVE MATCH', 'مباراة مباشرة'],
    ['Live feed received. Press Play on the video to start.', 'وصل البث المباشر. اضغط تشغيل على الفيديو للبدء.'],
    ['Video stopped. Waiting for another camera…', 'توقف الفيديو. بانتظار كاميرا أخرى…'],
    ['Live camera disconnected. Ask the controller to resend.', 'انقطعت الكاميرا المباشرة. اطلب من جهاز التحكم إعادة الإرسال.'],
    ['Connection error:', 'خطأ في الاتصال:'],
    ['Camera mode. Connect to controller code', 'وضع الكاميرا. اتصل برمز جهاز التحكم'],
    ['Invalid camera code. Open a new link from the controller.', 'رمز الكاميرا غير صالح. افتح رابطًا جديدًا من جهاز التحكم.'],
    ['Missing replay video', 'فيديو الإعادة مفقود'], ['Display replay error:', 'خطأ في إعادة العرض:'],
    ['First pair this controller with a display, then add a camera. The 📺 Send live match button appears below each connected camera. Live Match Viewer is a separate video + sound screen.', 'اربط جهاز التحكم هذا بشاشة أولًا ثم أضف كاميرا. يظهر زر 📺 إرسال المباراة المباشرة أسفل كل كاميرا متصلة. مشاهد المباراة المباشرة شاشة منفصلة (فيديو + صوت).'],
    ['Camera connected to controller.', 'تم ربط الكاميرا بجهاز التحكم.'],
    ['. A temporary 15-second replay will be ready after the first completed clip. Closing this page clears replay memory.', '. ستكون إعادة مؤقتة مدتها 15 ثانية جاهزة بعد أول مقطع مكتمل. إغلاق هذه الصفحة يمسح ذاكرة الإعادة.'],
    [' with sound', ' مع الصوت'], [' (no sound from that phone)', ' (بلا صوت من ذلك الهاتف)'], [' connected', ' متصلة'],
    ['Camera ', 'الكاميرا '], ['Goal line camera', 'كاميرا خط المرمى'],
    ['Goaaal pairing', 'اقتران جووول'], ['Goaaal channel', 'قناة جووول'],
    ['Start camera', 'بدء الكاميرا'], ['Connect', 'اتصال'], ['Enter', 'إدخال'],
  ].sort((a, b) => b[0].length - a[0].length);

  const isAr = () => { try { return state.lang !== 'en'; } catch { return document.documentElement.lang !== 'en'; } };
  const translate = s => {
    let out = s, hit = false;
    for (const [en, ar] of PHRASES) if (out.includes(en)) { out = out.split(en).join(ar); hit = true; }
    return hit ? out : s;
  };
  // Static page text and the app's own panels already carry both languages.
  const SKIP = '#panel-football,#panel-handball,#panel-tennis,#panel-volleyball,#panel-basketball,#panel-thirty,.mast,.notes,.appendhub-global-nav,.toast,#modal,script,style';
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const apply = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
    for (const n of nodes) {
      const p = n.parentElement; if (!p || p.closest(SKIP)) continue;
      if (n.__gwAr !== undefined && n.nodeValue === n.__gwAr) {          // we wrote this value
        if (!isAr()) { n.nodeValue = n.__gwEn; n.__gwAr = undefined; }
        continue;
      }
      if (!/[A-Za-z]{2}/.test(n.nodeValue)) continue;
      if (!isAr()) continue;
      const ar = translate(n.nodeValue);
      if (ar !== n.nodeValue) { n.__gwEn = n.nodeValue; n.__gwAr = ar; n.nodeValue = ar; }
    }
    if (root.querySelectorAll) for (const el of root.querySelectorAll('[placeholder],[title],[aria-label]')) {
      if (el.closest(SKIP)) continue;
      for (const a of ATTRS) {
        const v = el.getAttribute(a); if (v == null) continue;
        const key = '__gw_' + a;
        if (el[key] && v === el[key].ar) { if (!isAr()) { el.setAttribute(a, el[key].en); el[key] = null; } continue; }
        if (!isAr() || !/[A-Za-z]{2}/.test(v)) continue;
        const ar = translate(v); if (ar !== v) { el[key] = { en: v, ar }; el.setAttribute(a, ar); }
      }
    }
  };

  let busy = false, queued = 0;
  const refresh = () => { queued = 0; busy = true; try { apply(document.body); } finally { busy = false; } };
  const schedule = () => { if (!busy && !queued) queued = requestAnimationFrame(refresh); };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();

  for (const fn of ['alert', 'confirm', 'prompt']) {
    const orig = window[fn].bind(window);
    window[fn] = (msg, ...rest) => orig(isAr() ? translate(String(msg ?? '')) : msg, ...rest);
  }
})();
