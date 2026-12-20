/**
 * Debug APK yasash: `npm run android:apk` (avval `npm run android:sync` bajariladi).
 *
 * Java (JDK) va Android SDK ni o'zi topadi:
 *   - JAVA_HOME o'rnatilgan bo'lsa — o'sha; aks holda Android Studio ichidagi JDK (jbr);
 *   - ANDROID_HOME / ANDROID_SDK_ROOT yoki odatiy SDK papkalari.
 * SDK yo'li android/local.properties fayliga yoziladi (bu fayl git'ga kirmaydi).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const isWin = process.platform === 'win32';
const androidDir = resolve('android');

function firstExisting(paths) {
  return paths.find((p) => p && existsSync(p));
}

const javaBin = (home) => join(home, 'bin', isWin ? 'java.exe' : 'java');

const javaHome = firstExisting(
  [
    process.env.JAVA_HOME,
    // Android Studio bilan birga keladigan JDK
    'D:\\Program files\\ANDROID\\ANDROID STUDIO\\jbr',
    'C:\\Program Files\\Android\\Android Studio\\jbr',
    join(process.env.LOCALAPPDATA ?? '', 'Programs', 'Android Studio', 'jbr'),
    '/Applications/Android Studio.app/Contents/jbr/Contents/Home',
    '/opt/android-studio/jbr',
  ].filter((h) => h && existsSync(javaBin(h))),
);

const sdkDir = firstExisting([
  process.env.ANDROID_HOME,
  process.env.ANDROID_SDK_ROOT,
  'D:\\Android\\Sdk',
  join(process.env.LOCALAPPDATA ?? '', 'Android', 'Sdk'),
  join(homedir(), 'Library', 'Android', 'sdk'),
  join(homedir(), 'Android', 'Sdk'),
]);

const missing = [];
if (!javaHome) missing.push('Java (JDK 21) — Android Studio o‘rnating yoki JAVA_HOME ni JDK papkasiga yo‘naltiring');
if (!sdkDir) missing.push('Android SDK — Android Studio > SDK Manager orqali o‘rnating yoki ANDROID_HOME ni ko‘rsating');
if (missing.length) {
  console.error('APK yasab bo‘lmadi, yetishmayapti:\n  - ' + missing.join('\n  - '));
  process.exit(1);
}

// SDK yo'lini local.properties ga yozamiz (Windows yo'lida \ va : belgilarini ekranlash kerak)
const escaped = sdkDir.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
writeFileSync(join(androidDir, 'local.properties'), `sdk.dir=${escaped}\n`);

console.log(`Java:        ${javaHome}`);
console.log(`Android SDK: ${sdkDir}\n`);

// To'liq yo'l bilan chaqiramiz (Windows'da joriy papka qidiruvga kirmasligi mumkin)
const gradlew = join(androidDir, isWin ? 'gradlew.bat' : 'gradlew');
const result = spawnSync(isWin ? `"${gradlew}"` : gradlew, ['assembleDebug', '--console=plain'], {
  cwd: androidDir,
  stdio: 'inherit',
  shell: isWin,
  env: { ...process.env, JAVA_HOME: javaHome, ANDROID_HOME: sdkDir },
});

if (result.status !== 0) {
  console.error('\nGradle build muvaffaqiyatsiz tugadi (yuqoridagi xabarlarni ko‘ring).');
  process.exit(result.status ?? 1);
}

const apk = join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
console.log(`\nTayyor! Debug APK: ${apk}`);
