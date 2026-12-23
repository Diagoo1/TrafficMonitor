; Makes TrafficMonitor-Setup.exe. Use tools\build-release.ps1, which passes Version, Source and Output.
#ifndef Version
  #define Version "2.0.0"
#endif
[Setup]
#ifdef TestBuild
; Installs for one user, without tasks or shortcuts, to try the steps without touching the computer.
AppId=TrafficMonitor-SetupTest
PrivilegesRequired=lowest
#else
AppId={{6B0E2C1E-6B1B-4C0B-9C55-2F0E5C0A7D11}
PrivilegesRequired=admin
#endif
AppName=Traffic Monitor
AppVersion={#Version}
AppPublisher=Tarek Sadek
AppPublisherURL=https://github.com/Diagoo1/TrafficMonitor
AppUpdatesURL=https://github.com/Diagoo1/TrafficMonitor/releases
VersionInfoVersion={#Version}
DefaultDirName={autopf}\Traffic Monitor
DisableDirPage=yes
DisableProgramGroupPage=yes
MinVersion=10.0.17763
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
SetupIconFile=..\src\Assets\Icons\icon.ico
UninstallDisplayIcon={app}\TrafficMonitor.exe
UninstallDisplayName=Traffic Monitor
WizardStyle=modern
Compression=lzma2/ultra64
SolidCompression=yes
; The running copy is asked to close below, so that it saves its totals first.
CloseApplications=no
OutputDir={#Output}
OutputBaseFilename=TrafficMonitor-Setup

[Languages]
Name: "en"; MessagesFile: "compiler:Default.isl"
Name: "ar"; MessagesFile: "compiler:Languages\Arabic.isl"
Name: "fr"; MessagesFile: "compiler:Languages\French.isl"
Name: "es"; MessagesFile: "compiler:Languages\Spanish.isl"
Name: "ru"; MessagesFile: "compiler:Languages\Russian.isl"

[Files]
Source: "{#Source}\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion

#ifndef TestBuild
[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; Flags: unchecked

[Icons]
Name: "{autoprograms}\Traffic Monitor"; Filename: "{app}\TrafficMonitor.exe"
Name: "{autodesktop}\Traffic Monitor"; Filename: "{app}\TrafficMonitor.exe"; Tasks: desktopicon

[Run]
; The app hands itself over to its task, which gives it its rights.
Filename: "{app}\TrafficMonitor.exe"; Description: "{cm:LaunchProgram,Traffic Monitor}"; Flags: nowait postinstall skipifsilent
; After an automatic update: back to work, without a window.
Filename: "{app}\TrafficMonitor.exe"; Parameters: "--autostart"; Flags: nowait; Check: WizardSilent

[UninstallRun]
Filename: "{app}\TrafficMonitor.exe"; Parameters: "--quit"; Flags: runhidden; RunOnceId: "Quit"
Filename: "{app}\TrafficMonitor.exe"; Parameters: "--setup-remove"; Flags: runhidden; RunOnceId: "Tasks"
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall delete rule name=""TrafficMonitor block"""; Flags: runhidden; RunOnceId: "Rules"
#endif

[UninstallDelete]
Type: filesandordirs; Name: "{app}\Update"

[Code]
var
  Finished: Boolean;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  Code: Integer;
begin
  Result := '';
  if FileExists(ExpandConstant('{app}\TrafficMonitor.exe')) then
    Exec(ExpandConstant('{app}\TrafficMonitor.exe'), '--quit', '', SW_HIDE, ewWaitUntilTerminated, Code);
#ifndef TestBuild
  { A copy that did not answer, or a portable one, would keep the new one from starting. }
  Exec(ExpandConstant('{sys}\taskkill.exe'), '/F /IM TrafficMonitor.exe', '', SW_HIDE, ewWaitUntilTerminated, Code);
#endif
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  Code: Integer;
begin
#ifndef TestBuild
  if CurStep = ssPostInstall then
    if not Exec(ExpandConstant('{app}\TrafficMonitor.exe'), '--setup-install', '', SW_HIDE, ewWaitUntilTerminated, Code) or (Code <> 0) then
      Log('Tasks were not created: ' + IntToStr(Code));
#endif
  if CurStep = ssDone then Finished := True;
end;

procedure DeinitializeSetup();
var
  Code: Integer;
begin
  { A failed automatic update must not leave the user without the app. }
  if WizardSilent and not Finished then
    if FileExists(ExpandConstant('{autopf}\Traffic Monitor\TrafficMonitor.exe')) then
      Exec(ExpandConstant('{autopf}\Traffic Monitor\TrafficMonitor.exe'), '--autostart', '', SW_SHOW, ewNoWait, Code);
end;
