Unicode true
!include MUI2.nsh
Name "Servolder"
OutFile "${OUT}"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Servolder"
SetCompressor /SOLID lzma
SetCompressorDictSize 64
BrandingText "Servolder ${VERSION} by NEXORA LLC"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Servolder"
VIAddVersionKey "CompanyName" "NEXORA LLC"
VIAddVersionKey "LegalCopyright" "NEXORA LLC"
VIAddVersionKey "FileDescription" "Servolder Setup"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEFINISHPAGE_BITMAP "brand/side.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "brand/side.bmp"
!define MUI_WELCOMEPAGE_TITLE "Welcome To Servolder"
!define MUI_WELCOMEPAGE_TEXT "See your Linux server as normal folders, with a terminal built in.$\r$\n$\r$\nSetup installs Servolder for your Windows account only, so it does not need administrator rights."
!define MUI_FINISHPAGE_TITLE "Servolder Is Ready"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Servolder.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Open Servolder"
!define MUI_FINISHPAGE_LINK "Made By NEXORA LLC"
!define MUI_FINISHPAGE_LINK_LOCATION "https://www.linkedin.com/company/nexorallc-official"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!define UN "Software\Microsoft\Windows\CurrentVersion\Uninstall\Servolder"
!macro WaitClosed
  !define ID ${__LINE__}
  check_${ID}:
  IfFileExists "$INSTDIR\Servolder.exe" 0 ok_${ID}
  ClearErrors
  FileOpen $0 "$INSTDIR\Servolder.exe" a
  IfErrors 0 close_${ID}
  MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Servolder is open. Close it, then choose Retry." /SD IDCANCEL IDRETRY check_${ID}
  Abort
  close_${ID}:
  FileClose $0
  ok_${ID}:
  !undef ID
!macroend
Section
  !insertmacro WaitClosed
  SetOutPath "$INSTDIR"
  File /r "${SRC}/*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Servolder.lnk" "$INSTDIR\Servolder.exe"
  CreateShortcut "$DESKTOP\Servolder.lnk" "$INSTDIR\Servolder.exe"
  WriteRegStr HKCU "${UN}" "DisplayName" "Servolder"
  WriteRegStr HKCU "${UN}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UN}" "Publisher" "NEXORA LLC"
  WriteRegStr HKCU "${UN}" "DisplayIcon" "$INSTDIR\Servolder.exe"
  WriteRegStr HKCU "${UN}" "URLInfoAbout" "https://servolder.nexorallc.co"
  WriteRegStr HKCU "${UN}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UN}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${UN}" "NoModify" 1
  WriteRegDWORD HKCU "${UN}" "NoRepair" 1
  WriteRegDWORD HKCU "${UN}" "EstimatedSize" 325000
SectionEnd
Section "Uninstall"
  !insertmacro WaitClosed
  Delete "$SMPROGRAMS\Servolder.lnk"
  Delete "$DESKTOP\Servolder.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UN}"
SectionEnd
