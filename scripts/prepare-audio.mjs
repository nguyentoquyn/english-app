import Database from "better-sqlite3";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";

const folder="data/audio";
if(process.platform!=="win32") throw Error("Run this local voice generator on Windows.");
const db=new Database("mobile/android/app/src/main/assets/study/course.db",{readonly:true});
const lines=new Set(db.prepare("SELECT line FROM dialogue").pluck().all());
for(const body of db.prepare("SELECT body FROM activity").pluck().iterate()){
  const {say}=JSON.parse(body);
  if(say)lines.add(say);
}
db.close();
const {toeicEditions}=await import("../content/data/toeic-studio.ts");
const {advancedSets}=await import("../content/data/toeic-advanced.ts");
for(const {activities} of [...advancedSets,...toeicEditions])for(const item of activities)if(item.say)lines.add(item.say);
fs.mkdirSync(folder,{recursive:true});
const catalog=[...lines].filter(s=>s.trim()).map(text=>({text,id:createHash("sha256").update(text).digest("hex")}));
fs.writeFileSync(folder+"/source.json",JSON.stringify(catalog));
execFileSync("powershell.exe",["-NoProfile","-NonInteractive","-Command",`
$ErrorActionPreference="Stop"
Add-Type -AssemblyName System.Speech
$voice=New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
 $name=$voice.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -eq "en-US" } | Select-Object -First 1
 if (!$name) {throw "Install an English desktop voice"}
 $voices=@($voice.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -eq "en-US" } | ForEach-Object {$_.VoiceInfo.Name} | Sort-Object Length | Group-Object {($_ -split " ")[1]} | ForEach-Object {$_.Group[0]})
 Write-Output $voices
 $format=[System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(16000,[System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,[System.Speech.AudioFormat.AudioChannel]::Mono)
 foreach ($entry in (Get-Content -Raw -Encoding UTF8 data/audio/source.json | ConvertFrom-Json)){
   $path="data/audio/"+$entry.id+".wav"
   if(Test-Path -LiteralPath $path){continue}
   $voice.SetOutputToWaveFile("$path.part",$format)
   $turns=$entry.text -split "\n"
   $start=[Convert]::ToInt32($entry.id.Substring(0,2),16)
   $scriptBlock=New-Object System.Speech.Synthesis.PromptBuilder
   for($i=0;$i -lt $turns.Count;$i++){
     $role=$i%2
     if($turns[$i] -like 'Option *'){$role=1}
     $scriptBlock.StartVoice([string]$voices[($start+$role)%$voices.Count])
     $scriptBlock.AppendText($turns[$i])
     $scriptBlock.EndVoice()
     $scriptBlock.AppendBreak([TimeSpan]::FromMilliseconds($(if($turns[$i] -like 'Option *'){600}else{330})))
   }
   $voice.Speak($scriptBlock)
   $voice.SetOutputToNull()
   Move-Item -LiteralPath "$path.part" -Destination $path
 }
}finally{$voice.Dispose()}
`],{stdio:"inherit",windowsHide:true});
console.log("Local audio files:",catalog.length);
