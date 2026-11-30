/* ============================================================
   TechFix Pro — Crystal-Clear Computer Troubleshooting Database
   Every solution includes:
   - title: Clear action heading
   - level: Beginner / Intermediate / Advanced (Safe)
   - time: Estimated duration
   - actionPath: Exact visual menu breadcrumb or key combo
   - substeps: Numbered micro-actions (1, 2, 3...)
   - expectedResult: How the user knows the step worked
   - command (optional): One-click copy command right inside the step
   ============================================================ */
window.TECHFIX_KB = [
  {
    id: "ISS-001",
    title: "My Storage / C: Drive Is Full (Low Disk Space Warning)",
    category: "Storage & Disk",
    severity: "High",
    estTime: "10–15 mins",
    icon: "💾",
    accentColor: "#38bdf8",
    keywords: [
      "storage full", "disk full", "c drive full", "low disk space", "out of space",
      "free up space", "hard drive full", "ssd full", "no space left", "clean drive",
      "temp files", "storage sense", "memory full"
    ],
    summary: "Your main drive (C:) has run out of free space, causing slow performance, failed Windows updates, and blocking you from saving new files.",
    firstAid: "Fastest 60-Second Relief: Empty your Recycle Bin right now, then press Win + R, type %temp%, press Enter, and delete everything inside.",
    quickShortcut: "Win + I  ➔  System  ➔  Storage",
    causes: [
      "Leftover Windows Update cache & temporary app files (%TEMP%) taking up 5–25 GB",
      "Old Windows upgrade backup folder (Windows.old) consuming 15–30 GB",
      "Forgotten large installers (.exe, .iso, .zip) inside your Downloads folder",
      "Dormant hibernation file (hiberfil.sys) reserving 6–16 GB of SSD space"
    ],
    steps: {
      windows: [
        {
          title: "Delete Hidden Temporary Files (%TEMP% & TEMP)",
          level: "Easy · Safe for All Users",
          time: "2 mins",
          actionPath: "Press  Win + R  ➔  Type  %temp%  ➔  Press  Enter",
          substeps: [
            "Hold down the **Windows Key** on your keyboard and press **R** to open the **Run** box.",
            "Type `%temp%` into the box and click **OK** (or press **Enter**). A folder full of temporary cache files will open.",
            "Press **Ctrl + A** to highlight every file in that folder.",
            "Press **Shift + Delete** on your keyboard and click **Yes** to permanently delete them.",
            "If a box pops up saying *'File In Use'*, check **Do this for all current items** and click **Skip**.",
            "Repeat once more: press **Win + R**, type `temp` (without `%` signs), press **Enter**, and delete all files inside."
          ],
          expectedResult: "Instantly frees between 1 GB and 15 GB of junk cache files without affecting any of your personal documents."
        },
        {
          title: "Run Built-In Windows Storage Sense & Temporary Files Cleanup",
          level: "Easy · Built-In Tool",
          time: "3 mins",
          actionPath: "Press  Win + I  ➔  System  ➔  Storage  ➔  Temporary files",
          substeps: [
            "Press **Win + I** to open **Windows Settings**.",
            "Click **System** on the left, then click **Storage** on the right.",
            "Toggle **Storage Sense** to **On** (this prevents your disk from filling up again).",
            "Click on **Temporary files** in the storage breakdown list.",
            "Check the boxes for **Windows Update Cleanup**, **Recycle Bin**, **Thumbnails**, **Delivery Optimization Files**, and **Temporary Internet Files**.",
            " *(Caution: Leave 'Downloads' unchecked here unless you want your entire Downloads folder wiped)*.",
            "Click the **Remove files** button at the top and wait for the cleanup bar to finish."
          ],
          expectedResult: "Reclaims 5 GB to 25 GB of old Windows Update packages and system cache."
        },
        {
          title: "Remove 'Windows.old' Using Administrator Disk Cleanup",
          level: "Easy · Deep System Cleanup",
          time: "4 mins",
          actionPath: "Start Menu  ➔  Type  Disk Cleanup  ➔  Run as administrator",
          command: "cleanmgr /lowdisk",
          substeps: [
            "Press the **Windows Start Key**, type `Disk Cleanup`, right-click **Disk Cleanup** in the results, and select **Run as administrator**.",
            "Select drive **C:** and click **OK**.",
            "Check **Previous Windows installations** (if listed), **Windows Upgrade Log Files**, and **DirectX Shader Cache**.",
            "Click **OK**, then click **Delete Files** when prompted."
          ],
          expectedResult: "Deletes old Windows version backups (`Windows.old`), freeing up to 20–30 GB in one step."
        },
        {
          title: "Sort Installed Apps & Downloads Folder by Largest Size",
          level: "Easy · Manual Review",
          time: "3 mins",
          actionPath: "Win + I  ➔  Apps  ➔  Installed apps  ➔  Sort by: Size (Large to small)",
          substeps: [
            "Press **Win + I**, click **Apps**, then click **Installed apps** (or **Apps & features**).",
            "Change the **Sort by** dropdown at the top right from *Name* to **Size (Large to small)**.",
            "Click the three dots `•••` next to any heavy game or software you no longer use and click **Uninstall**.",
            "Next, press **Win + E** to open **File Explorer**, click **Downloads**, click **Sort ➔ Size ➔ Gigantic / Huge**, and delete old `.iso`, `.zip`, or `.exe` setup files you already installed."
          ],
          expectedResult: "Identifies the exact multi-gigabyte programs and forgotten downloads hogging your drive."
        },
        {
          title: "Turn Off Hibernation File (Optional — Instantly Frees 6 GB to 16 GB)",
          level: "Intermediate · Admin Command",
          time: "1 min",
          actionPath: "Start Menu  ➔  Type  cmd  ➔  Run as administrator",
          command: "powercfg -h off",
          substeps: [
            "Windows reserves a hidden file (`C:\\hiberfil.sys`) equal to 40%–75% of your RAM just for Hibernate mode (Sleep mode still works normally without it).",
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and choose **Run as administrator**.",
            "Copy and paste `powercfg -h off` into the black window and press **Enter**."
          ],
          expectedResult: "Immediately recovers 6 GB to 16 GB of SSD space."
        }
      ],
      mac: [
        {
          title: "Use macOS Storage Management & Optimize Storage",
          level: "Easy · Built-In Tool",
          time: "3 mins",
          actionPath: "Apple Menu ()  ➔  System Settings  ➔  General  ➔  Storage",
          substeps: [
            "Click the **Apple Icon ()** at the top-left corner and choose **System Settings**.",
            "Click **General** in the sidebar, then click **Storage** on the right.",
            "Click **Empty Trash Automatically** and review the **Documents (Large Files)** section to remove old `.dmg` installers and videos."
          ],
          expectedResult: "Clears purgeable macOS caches and identifies the largest files on your Mac."
        },
        {
          title: "Clear User Application Caches Safely",
          level: "Intermediate · Finder",
          time: "3 mins",
          actionPath: "Finder  ➔  Cmd + Shift + G  ➔  ~/Library/Caches",
          substeps: [
            "Switch to **Finder** and press **Cmd + Shift + G**.",
            "Type `~/Library/Caches` and press **Return**.",
            "Delete cache folders belonging to browsers or old uninstalled apps, then empty your **Trash**."
          ],
          expectedResult: "Reclaims 3 GB to 20 GB of accumulated app cache data."
        }
      ],
      linux: [
        {
          title: "Clean Package Cache & Trim Systemd Journal Logs",
          level: "Intermediate · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  apt clean & journalctl vacuum",
          command: "sudo apt clean && sudo apt autoremove -y && sudo journalctl --vacuum-size=100M",
          substeps: [
            "Open your Terminal (`Ctrl + Alt + T`).",
            "Run `df -h` to verify which partition is full.",
            "Run the cleanup command above to remove cached `.deb` packages, orphaned dependencies, and oversized system logs."
          ],
          expectedResult: "Frees 2 GB to 12 GB from `/var/cache/apt` and `/var/log/journal`."
        }
      ]
    },
    commands: [
      { label: "Launch Deep Disk Cleanup Utility", cmd: "cleanmgr /lowdisk" },
      { label: "Delete Hidden Hibernation File (Frees 6–16 GB)", cmd: "powercfg -h off" },
      { label: "Shrink Windows WinSxS Component Store (Admin)", cmd: "Dism.exe /online /Cleanup-Image /StartComponentCleanup /ResetBase" }
    ],
    whenToSeekHelp: "If your C: drive still fills up automatically within hours after cleaning, use a free visual disk analyzer like WizTree or TreeSize Free to check if a malfunctioning log file or backup app is writing gigabytes in the background.",
    prevention: "Keep at least 15%–20% of your SSD free at all times so Windows Virtual Memory and SSD wear-leveling run at peak speed."
  },

  {
    id: "ISS-002",
    title: "My Laptop Is Freezing, Hanging, or Not Responding",
    category: "Performance & Freezing",
    severity: "High",
    estTime: "5–15 mins",
    icon: "🧊",
    accentColor: "#a78bfa",
    keywords: [
      "freezing", "freezen", "frozen", "hanging", "hangs", "not responding",
      "stuck", "unresponsive", "mouse frozen", "screen frozen", "lagging",
      "computer froze", "laptop freezes", "locks up"
    ],
    summary: "Your laptop screen, mouse cursor, or open program suddenly stops responding to clicks or keyboard typing.",
    firstAid: "Instant Unfreeze Trick: Press Win + Ctrl + Shift + B together right now! Your screen will blink once and beep—this restarts a frozen graphics driver in 1 second without closing your apps.",
    quickShortcut: "Win + Ctrl + Shift + B   (Resets Graphics Driver)",
    causes: [
      "Graphics driver hang or browser GPU hardware acceleration conflict",
      "Runaway program using 100% RAM or 100% Disk in the background",
      "Corrupted Windows system files or damaged SSD/hard drive blocks",
      "CPU thermal throttling because the cooling fan vents are blocked"
    ],
    steps: {
      windows: [
        {
          title: "Reset Your Graphics Card Driver Instantly (No Reboot Needed)",
          level: "Easy · Instant Rescue",
          time: "10 secs",
          actionPath: "Keyboard Combo:  Win + Ctrl + Shift + B",
          substeps: [
            "Hold down **Windows Key + Ctrl + Shift** and tap the **B** key once.",
            "Your screen will flash black for 1 second and you will hear a short beep.",
            "Move your mouse cursor to test if the screen has unfrozen."
          ],
          expectedResult: "Clears display buffer lockups immediately without losing any unsaved documents."
        },
        {
          title: "Close the Frozen Program via Task Manager",
          level: "Easy · Built-In Tool",
          time: "1 min",
          actionPath: "Keyboard Combo:  Ctrl + Shift + Esc  ➔  End Task",
          substeps: [
            "Press **Ctrl + Shift + Esc** together to open **Task Manager** directly.",
            "Look under the **Status** column for any app labeled **Not responding**, or click the **CPU** and **Memory** column headers to see which app is using **90%–100%**.",
            "Click on that frozen application once, then click the **End task** button at the top-right (or right-click it ➔ **End task**)."
          ],
          expectedResult: "Terminates the hung application and immediately frees your CPU and RAM."
        },
        {
          title: "Restart Windows Explorer (If Your Taskbar or Start Menu Froze)",
          level: "Easy · Built-In Tool",
          time: "1 min",
          actionPath: "Task Manager (Ctrl + Shift + Esc)  ➔  Windows Explorer  ➔  Restart",
          command: "taskkill /f /im explorer.exe && start explorer.exe",
          substeps: [
            "Open **Task Manager** (**Ctrl + Shift + Esc**).",
            "Scroll down the list to find **Windows Explorer** (yellow folder icon).",
            "Right-click **Windows Explorer** and click **Restart**.",
            "Your taskbar will disappear for 2 seconds and reload fresh."
          ],
          expectedResult: "Unfreezes a stuck Windows taskbar, Start Menu, or desktop icons without restarting the computer."
        },
        {
          title: "Repair Corrupted Windows System Files (DISM & SFC Scan)",
          level: "Intermediate · Admin Command",
          time: "8 mins",
          actionPath: "Start Menu  ➔  Type  cmd  ➔  Run as administrator",
          command: "DISM /Online /Cleanup-Image /RestoreHealth && sfc /scannow",
          substeps: [
            "If your laptop freezes repeatedly every day, corrupted system files are often to blame.",
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and click **Run as administrator**.",
            "Click **Copy** on the command above, paste it into Command Prompt, and press **Enter**.",
            "Wait until verification reaches **100% complete**, then restart your laptop."
          ],
          expectedResult: "Automatically finds and replaces damaged Windows operating system DLLs."
        },
        {
          title: "Turn Off Browser Hardware Acceleration (If It Freezes in Chrome/Edge)",
          level: "Easy · Browser Fix",
          time: "1 min",
          actionPath: "Chrome / Edge Settings  ➔  System  ➔  Graphics Acceleration OFF",
          substeps: [
            "If your laptop usually freezes while watching YouTube or browsing with many tabs open, open **Chrome** or **Microsoft Edge**.",
            "Click the three dots `•••` at the top-right ➔ **Settings** ➔ **System** (or **System and performance**).",
            "Toggle **OFF** *Use graphics acceleration when available* and click **Restart**."
          ],
          expectedResult: "Eliminates whole-screen freezes caused by integrated Intel/AMD GPU driver conflicts in web browsers."
        }
      ],
      mac: [
        {
          title: "Force Quit the Frozen Mac Application",
          level: "Easy · Shortcut",
          time: "30 secs",
          actionPath: "Keyboard Combo:  Cmd + Option + Esc",
          substeps: [
            "Press **Command (⌘) + Option (⌥) + Esc** together.",
            "Select the unresponsive application in the list and click **Force Quit**."
          ],
          expectedResult: "Closes the frozen macOS application immediately."
        }
      ],
      linux: [
        {
          title: "Kill Unresponsive Window or Process",
          level: "Easy · Terminal / Shortcut",
          time: "1 min",
          actionPath: "Alt + F2  ➔  Type  xkill  ➔  Click frozen window",
          command: "ps aux --sort=-%mem | head -n 10",
          substeps: [
            "Press **Alt + F2**, type `xkill`, and press **Enter**.",
            "Your cursor will turn into an `X`—click once on the frozen window to terminate it immediately."
          ],
          expectedResult: "Forces the X11/Wayland server to disconnect the frozen window."
        }
      ]
    },
    commands: [
      { label: "Repair Damaged Windows System Files (Admin)", cmd: "sfc /scannow" },
      { label: "Repair Windows System Image (Admin)", cmd: "DISM /Online /Cleanup-Image /RestoreHealth" },
      { label: "Restart Frozen Windows Desktop & Taskbar", cmd: "taskkill /f /im explorer.exe && start explorer.exe" }
    ],
    whenToSeekHelp: "If the laptop freezes with a buzzing sound from the speakers or checkerboard lines on the screen even inside the BIOS setup screen, the RAM stick or motherboard solder joints may need physical inspection.",
    prevention: "Avoid keeping more than 25 heavy browser tabs open on an 8 GB RAM laptop, and restart your PC at least once every 3–5 days instead of only closing the lid."
  },

  {
    id: "ISS-003",
    title: "Blue Screen of Death (BSOD) / 'Your PC Ran Into a Problem'",
    category: "Blue Screen (BSOD)",
    severity: "Critical",
    estTime: "15–25 mins",
    icon: "🟦",
    accentColor: "#f43f5e",
    keywords: [
      "blue screen", "bsod", "stop code", "your pc ran into a problem",
      "critical_process_died", "irql_not_less_or_equal", "memory_management",
      "system_service_exception", "dpc_watchdog_violation", "kernel_data_inpage_error",
      "ntfs_file_system", "video_tdr_failure", "crash dump", "restarts randomly"
    ],
    summary: "Windows stops completely and displays a Blue Screen with a sad face :( and a Stop Code at the bottom to prevent hardware or data damage.",
    firstAid: "Look at the bottom line of the Blue Screen and write down the exact ALL_CAPS_STOP_CODE (for example: IRQL_NOT_LESS_OR_EQUAL or MEMORY_MANAGEMENT) and any file ending in .sys.",
    quickShortcut: "Win + X  ➔  Device Manager   |   Win + R  ➔  mdsched.exe",
    causes: [
      "IRQL_NOT_LESS_OR_EQUAL / SYSTEM_SERVICE_EXCEPTION ➔ Corrupted device driver (Wi-Fi, Graphics, or Audio)",
      "MEMORY_MANAGEMENT / PFN_LIST_CORRUPT ➔ Faulty or loose RAM memory stick",
      "CRITICAL_PROCESS_DIED / NTFS_FILE_SYSTEM ➔ Corrupted Windows OS files or failing SSD drive",
      "VIDEO_TDR_FAILURE ➔ Graphics card driver crashed and failed to recover"
    ],
    steps: {
      windows: [
        {
          title: "Boot into Safe Mode (If Blue Screen Blocks Normal Startup)",
          level: "Easy · Recovery Mode",
          time: "3 mins",
          actionPath: "Hold Shift + Click Restart  ➔  Troubleshoot  ➔  Advanced options  ➔  Startup Settings  ➔  Press 4",
          substeps: [
            "If you can reach the Windows login screen, hold down the **Shift Key** on your keyboard while clicking **Power ➔ Restart**.",
            "*(If you cannot reach login, turn your PC on and hold the Power button to turn it off as soon as the Windows logo appears—repeat 3 times until **Preparing Automatic Repair** opens)*.",
            "Click **Troubleshoot ➔ Advanced options ➔ Startup Settings ➔ Restart**.",
            "When the numbered list appears, press **4** (or **F4**) on your keyboard to boot into **Safe Mode** (only core Microsoft drivers load here)."
          ],
          expectedResult: "Gets you safely onto your desktop without triggering the third-party driver causing the Blue Screen."
        },
        {
          title: "Roll Back or Update Faulty Display & Network Drivers",
          level: "Easy · Device Manager",
          time: "4 mins",
          actionPath: "Press  Win + X  ➔  Device Manager  ➔  Display adapters",
          command: "devmgmt.msc",
          substeps: [
            "Right-click the **Start Button** (or press **Win + X**) and click **Device Manager**.",
            "Look for any device with a **yellow triangle warning icon ⚠️**.",
            "Expand **Display adapters**, right-click your graphics card (Intel, AMD, or NVIDIA), and click **Properties**.",
            "Go to the **Driver** tab: if the crash started after a recent update, click **Roll Back Driver**. Otherwise, click **Update Driver ➔ Search automatically for drivers**.",
            "Also check **Network adapters** and update your Wi-Fi driver."
          ],
          expectedResult: "Replaces the unstable kernel driver responsible for over 70% of Blue Screen crashes."
        },
        {
          title: "Repair Corrupted Windows Kernel & System Files",
          level: "Intermediate · Admin Command",
          time: "8 mins",
          actionPath: "Start Menu  ➔  Type  cmd  ➔  Run as administrator",
          command: "DISM /Online /Cleanup-Image /RestoreHealth && sfc /scannow",
          substeps: [
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and choose **Run as administrator**.",
            "Copy and paste the DISM and SFC command above and press **Enter**.",
            "Wait for both scans to hit **100%** and repair any corrupted system files."
          ],
          expectedResult: "Fixes `CRITICAL_PROCESS_DIED` and `SYSTEM_SERVICE_EXCEPTION` caused by damaged Windows files."
        },
        {
          title: "Test Your RAM Sticks for Physical Errors",
          level: "Easy · Built-In Diagnostic",
          time: "10 mins",
          actionPath: "Press  Win + R  ➔  Type  mdsched.exe  ➔  Press  Enter",
          command: "mdsched.exe",
          substeps: [
            "Save any open work, press **Win + R**, type `mdsched.exe`, and press **Enter**.",
            "Click **Restart now and check for problems (recommended)**.",
            "Your PC will reboot into a blue diagnostic screen and test your RAM modules automatically, then reboot back to Windows with the test result."
          ],
          expectedResult: "Confirms whether your RAM sticks are healthy or causing `MEMORY_MANAGEMENT` blue screens."
        },
        {
          title: "Scan Your SSD / Hard Drive for File-System Errors",
          level: "Intermediate · Disk Check",
          time: "5 mins",
          actionPath: "Admin Command Prompt  ➔  chkdsk C: /f",
          command: "chkdsk C: /f",
          substeps: [
            "In **Command Prompt (Admin)**, type `chkdsk C: /f` and press **Enter**.",
            "Type `Y` when asked to schedule the check on the next system restart, then restart your PC."
          ],
          expectedResult: "Repairs corrupted disk directories that cause `NTFS_FILE_SYSTEM` and `KERNEL_DATA_INPAGE_ERROR` crashes."
        }
      ],
      mac: [
        {
          title: "Run Apple Diagnostics & Disk Utility First Aid",
          level: "Easy · macOS Recovery",
          time: "10 mins",
          actionPath: "Hold Power Button on Boot  ➔  Options  ➔  Disk Utility  ➔  First Aid",
          substeps: [
            "Unplug all external USB hubs, docks, and monitors.",
            "Boot into **macOS Recovery**, open **Disk Utility**, select **Macintosh HD**, and click **First Aid ➔ Run**."
          ],
          expectedResult: "Repairs APFS volume errors that trigger macOS kernel panics."
        }
      ],
      linux: [
        {
          title: "Inspect Kernel Panic Logs & Run Memtest86+",
          level: "Intermediate · Terminal",
          time: "5 mins",
          actionPath: "Terminal  ➔  journalctl -k -b -1",
          command: "journalctl -k -b -1 | tail -n 40",
          substeps: [
            "Run the command above to read the exact kernel backtrace from the crashed session.",
            "Select **Memtest86+** from the GRUB boot menu to verify RAM stability."
          ],
          expectedResult: "Identifies the exact failing kernel module or memory address."
        }
      ]
    },
    commands: [
      { label: "Repair Windows Kernel & OS Files (Admin)", cmd: "DISM /Online /Cleanup-Image /RestoreHealth && sfc /scannow" },
      { label: "Launch Windows RAM Memory Diagnostic Tool", cmd: "mdsched.exe" },
      { label: "Open System Restore to Undo Recent Bad Driver/Update", cmd: "rstrui.exe" }
    ],
    whenToSeekHelp: "If `mdsched.exe` reports hardware memory errors, or if you get a Blue Screen even while installing Windows from a USB stick, one of your RAM sticks or your SSD needs replacement.",
    prevention: "Never use sketchy third-party 'Driver Updater' tools—always get drivers from Windows Update or your laptop brand's official support tool (HP Support Assistant, Dell Update, Lenovo Vantage)."
  },

  {
    id: "ISS-004",
    title: "Computer Is Running Extremely Slow / 100% Disk or CPU Usage",
    category: "Performance & Freezing",
    severity: "Medium",
    estTime: "10–15 mins",
    icon: "🚀",
    accentColor: "#10b981",
    keywords: [
      "slow computer", "laptop slow", "100% disk", "high cpu", "high ram",
      "high memory", "takes forever to open", "boot slow", "sluggish", "speed up pc"
    ],
    summary: "Your laptop takes minutes to boot up, apps open slowly, typing lags, and Task Manager shows Disk, CPU, or Memory near 100%.",
    firstAid: "Fastest Speed Boost: Press Ctrl + Shift + Esc ➔ Click 'Startup apps' ➔ Disable every app with 'High' startup impact that you don't need at boot.",
    quickShortcut: "Ctrl + Shift + Esc  ➔  Startup apps",
    causes: [
      "10+ heavy programs launching automatically every time you turn on the PC",
      "Power mode accidentally set to 'Power Saver' instead of 'Balanced / Best Performance'",
      "Heavy desktop animations and transparency effects slowing down integrated graphics",
      "SysMain / Windows Search indexing saturating an older mechanical hard drive (100% Disk)"
    ],
    steps: {
      windows: [
        {
          title: "Disable Unnecessary Startup Programs",
          level: "Easy · High Impact",
          time: "2 mins",
          actionPath: "Press  Ctrl + Shift + Esc  ➔  Startup apps  ➔  Disable",
          substeps: [
            "Press **Ctrl + Shift + Esc** to open **Task Manager**.",
            "Click **Startup apps** (gauge icon on the left menu).",
            "Click the **Startup impact** column header so **High** impact apps appear at the top.",
            "Right-click non-essential apps (Spotify, Steam, Skype, Microsoft Teams, Cortana, Adobe Reader Updater, OneDrive if unused) and select **Disable**.",
            "*(Keep your Audio driver and Windows Security enabled)*."
          ],
          expectedResult: "Cuts boot time in half and frees 1–3 GB of RAM immediately on every restart."
        },
        {
          title: "Switch Power Mode to Balanced or Best Performance",
          level: "Easy · Settings",
          time: "1 min",
          actionPath: "Press  Win + I  ➔  System  ➔  Power & battery  ➔  Power mode",
          substeps: [
            "Press **Win + I** to open **Settings**.",
            "Click **System ➔ Power & battery**.",
            "Find **Power mode** and change it from *Best power efficiency* to **Balanced** or **Best performance**."
          ],
          expectedResult: "Restores full CPU clock speed so apps open snappily."
        },
        {
          title: "Turn Off Heavy Windows Animations & Transparency",
          level: "Easy · Instant UI Speedup",
          time: "2 mins",
          actionPath: "Press  Win + R  ➔  SystemPropertiesPerformance.exe",
          command: "SystemPropertiesPerformance.exe",
          substeps: [
            "Press **Win + R**, type `SystemPropertiesPerformance.exe`, and press **Enter**.",
            "Select **Adjust for best performance**.",
            "Check ONLY **Smooth edges of screen fonts** and **Show thumbnails instead of icons** so text and photos still look crisp.",
            "Click **Apply** and **OK**."
          ],
          expectedResult: "Makes window opening, minimizing, and Start menu navigation feel instant."
        },
        {
          title: "Fix '100% Disk Usage' & Optimize Your Drive",
          level: "Intermediate · Admin Command",
          time: "3 mins",
          actionPath: "Press  Win + R  ➔  dfrgui.exe  ➔  Optimize",
          command: "dfrgui.exe",
          substeps: [
            "Press **Win + R**, type `dfrgui.exe`, and press **Enter**.",
            "Select your **C: drive** and click **Optimize** (runs fast TRIM on SSDs or defragments HDDs).",
            "If you use an older mechanical Hard Disk Drive (HDD) and Task Manager shows **100% Disk** constantly, run `net.exe stop sysmain` in an Administrator Command Prompt."
          ],
          expectedResult: "Drops idle disk usage from 100% down to 0%–5%."
        }
      ],
      mac: [
        {
          title: "Remove Heavy Login Items on macOS",
          level: "Easy · System Settings",
          time: "2 mins",
          actionPath: "System Settings  ➔  General  ➔  Login Items",
          substeps: [
            "Open **System Settings ➔ General ➔ Login Items**.",
            "Select unneeded startup apps and click the minus `(-)` button below the list."
          ],
          expectedResult: "Speeds up macOS login and reduces background RAM pressure."
        }
      ],
      linux: [
        {
          title: "Check Slow Boot Services & Swap Usage",
          level: "Intermediate · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  systemd-analyze blame",
          command: "systemd-analyze blame | head -n 15",
          substeps: [
            "Run the command above to see which daemon is slowing down system boot."
          ],
          expectedResult: "Pinpoints slow background services."
        }
      ]
    },
    commands: [
      { label: "Open Visual Effects Performance Optimizer", cmd: "SystemPropertiesPerformance.exe" },
      { label: "Open Drive Optimizer (SSD TRIM / Defrag)", cmd: "dfrgui.exe" },
      { label: "Stop SysMain Service (Fixes 100% HDD Disk Usage)", cmd: "net.exe stop sysmain" }
    ],
    whenToSeekHelp: "If your laptop still uses a mechanical Hard Disk Drive (HDD) instead of an SSD, upgrading to a 512 GB SSD is an inexpensive upgrade that makes the laptop 8x faster.",
    prevention: "Audit your Task Manager Startup tab once a month after installing new software."
  },

  {
    id: "ISS-005",
    title: "Wi-Fi Connected But 'No Internet, Secured' / Can't Connect",
    category: "Internet & Wi-Fi",
    severity: "High",
    estTime: "5–10 mins",
    icon: "📶",
    accentColor: "#f59e0b",
    keywords: [
      "no internet", "wifi not working", "connected no internet", "network issue",
      "dns_probe_finished_nxdomain", "cannot connect to wifi", "slow internet",
      "wifi icon missing", "ip address conflict", "ethernet not working"
    ],
    summary: "Your laptop connects to the Wi-Fi network, but says 'No Internet, Secured'—or the Wi-Fi icon disappeared from the taskbar completely.",
    firstAid: "Quick Check: Test if your phone has internet on the same Wi-Fi. If your phone also has no internet, unplug your Wi-Fi router from wall power for 30 seconds and plug it back in.",
    quickShortcut: "Win + R  ➔  ncpa.cpl",
    causes: [
      "Corrupted DNS cache or stuck IP address lease on your laptop",
      "Windows Power Management turned off the internal Wi-Fi card during sleep",
      "ISP DNS server outage (`DNS_PROBE_FINISHED_NXDOMAIN` in browser)",
      "Corrupted Windows Winsock network catalog"
    ],
    steps: {
      windows: [
        {
          title: "Flush DNS Cache & Renew IP Address",
          level: "Easy · One-Click Command",
          time: "1 min",
          actionPath: "Start Menu  ➔  Type  cmd  ➔  Run as administrator",
          command: "ipconfig /flushdns && ipconfig /release && ipconfig /renew",
          substeps: [
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and select **Run as administrator**.",
            "Click **Copy** on the command above, paste it into the Command Prompt window, and press **Enter**.",
            "Wait 10 seconds for your Wi-Fi adapter to obtain a fresh IP lease from your router."
          ],
          expectedResult: "Resolves IP conflicts and stale DNS entries immediately."
        },
        {
          title: "Reset Windows Network Stack (Winsock & TCP/IP Reset)",
          level: "Easy · Admin Command",
          time: "2 mins",
          actionPath: "Admin Command Prompt  ➔  netsh winsock reset",
          command: "netsh winsock reset && netsh int ip reset",
          substeps: [
            "In the same **Administrator Command Prompt**, copy and run the command above.",
            "Restart your laptop after the command says *'Successfully reset the Winsock Catalog'*."
          ],
          expectedResult: "Repairs broken Windows socket layers after VPN or firewall glitches."
        },
        {
          title: "Set Fast Public DNS (Cloudflare 1.1.1.1 & Google 8.8.8.8)",
          level: "Intermediate · Network Adapter",
          time: "2 mins",
          actionPath: "Press  Win + R  ➔  ncpa.cpl  ➔  Wi-Fi Properties  ➔  IPv4",
          command: "ncpa.cpl",
          substeps: [
            "Press **Win + R**, type `ncpa.cpl`, and press **Enter**.",
            "Right-click your **Wi-Fi** adapter and click **Properties**.",
            "Double-click **Internet Protocol Version 4 (TCP/IPv4)**.",
            "Select **Use the following DNS server addresses** at the bottom.",
            "Type `1.1.1.1` in **Preferred DNS server** and `8.8.8.8` in **Alternate DNS server**, then click **OK**."
          ],
          expectedResult: "Fixes websites failing to load when your Internet Service Provider's DNS server is down."
        },
        {
          title: "Stop Windows from Turning Off Your Wi-Fi Card to Save Power",
          level: "Easy · Device Manager",
          time: "2 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Network adapters  ➔  Power Management",
          substeps: [
            "If your Wi-Fi disconnects or disappears after waking from sleep, press **Win + X** and open **Device Manager**.",
            "Expand **Network adapters** and double-click your **Wi-Fi / Wireless Adapter** (e.g., Intel, Realtek, MediaTek, Qualcomm).",
            "Click the **Power Management** tab at the top.",
            "UNCHECK **Allow the computer to turn off this device to save power** and click **OK**."
          ],
          expectedResult: "Prevents the Wi-Fi icon from vanishing when the laptop wakes up."
        }
      ],
      mac: [
        {
          title: "Renew DHCP Lease & Flush macOS DNS",
          level: "Easy · System Settings",
          time: "2 mins",
          actionPath: "System Settings  ➔  Wi-Fi  ➔  Details  ➔  TCP/IP  ➔  Renew DHCP Lease",
          command: "sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder",
          substeps: [
            "Open **System Settings ➔ Wi-Fi**, click **Details** next to your network, go to **TCP/IP**, and click **Renew DHCP Lease**."
          ],
          expectedResult: "Refreshes macOS network routing and DNS resolution."
        }
      ],
      linux: [
        {
          title: "Restart NetworkManager Service",
          level: "Easy · Terminal",
          time: "1 min",
          actionPath: "Terminal  ➔  systemctl restart NetworkManager",
          command: "sudo systemctl restart NetworkManager",
          substeps: [
            "Run the command above in Terminal to reinitialize Wi-Fi and DHCP."
          ],
          expectedResult: "Reconnects the wireless interface cleanly."
        }
      ]
    },
    commands: [
      { label: "Flush DNS & Refresh IP Address", cmd: "ipconfig /flushdns && ipconfig /release && ipconfig /renew" },
      { label: "Reset Winsock & TCP/IP Stack (Admin)", cmd: "netsh winsock reset && netsh int ip reset" },
      { label: "Open Network Connections Control Panel", cmd: "ncpa.cpl" }
    ],
    whenToSeekHelp: "If no Wi-Fi networks appear at all and your Wi-Fi adapter is missing from Device Manager even after clicking 'Scan for hardware changes', perform a 30-second power button drain or use a USB Wi-Fi dongle.",
    prevention: "Disable power-saving sleep on your wireless adapter in Device Manager."
  },

  {
    id: "ISS-006",
    title: "Laptop Overheating, Loud Fan Noise, or Sudden Heat Shutdown",
    category: "Battery & Hardware",
    severity: "High",
    estTime: "10–15 mins",
    icon: "🔥",
    accentColor: "#f43f5e",
    keywords: [
      "overheating", "hot laptop", "loud fan", "fan spinning fast", "shuts down randomly",
      "thermal throttling", "burning hot", "cpu temperature", "fan noise"
    ],
    summary: "Your laptop bottom or keyboard feels burning hot, the fan roars loudly nonstop, or the laptop suddenly powers off to protect the processor.",
    firstAid: "Immediate Cooling Fix: Take the laptop off any bed, pillow, or lap immediately! Place it on a hard table and prop the back two corners up by 1.5 cm (using two bottle caps) so cool air can enter the bottom vents.",
    quickShortcut: "Win + R  ➔  powercfg.cpl",
    causes: [
      "Soft surfaces (beds, couches, blankets) sealing the bottom intake vents",
      "Dust and lint mats blocking the internal copper heatsink fins",
      "Aggressive CPU Turbo Boost running at 100%+ voltage even during light tasks",
      "A stuck background process pegging CPU usage above 50% continuously"
    ],
    steps: {
      windows: [
        {
          title: "Elevate Rear Laptop Feet for Unblocked Airflow",
          level: "Easy · Physical Setup",
          time: "1 min",
          actionPath: "Place on Hard Desk  ➔  Elevate Rear Edge by 1.5 cm",
          substeps: [
            "Move the laptop onto a hard, flat desk or table.",
            "Prop up the **rear left and rear right rubber feet** by about 1.5 cm (use a laptop stand or two plastic bottle caps, taking care not to block the mesh vents).",
            "Feel the side or rear exhaust vent to verify warm air is actually blowing out."
          ],
          expectedResult: "Increases intake airflow by over 50% and drops chassis temperature by 5°C–8°C immediately."
        },
        {
          title: "Stop Runaway Background CPU Tasks",
          level: "Easy · Task Manager",
          time: "2 mins",
          actionPath: "Press  Ctrl + Shift + Esc  ➔  Sort by CPU column",
          substeps: [
            "Press **Ctrl + Shift + Esc** to open **Task Manager**.",
            "Click the **CPU** column header to sort from highest to lowest usage.",
            "Right-click any stuck app consuming **30%–100% CPU** while idle and click **End task**."
          ],
          expectedResult: "Stops unnecessary processor heat generation and quiets the cooling fan within 60 seconds."
        },
        {
          title: "Set Maximum Processor State to 99% (Drops Temps by 10°C–15°C)",
          level: "Intermediate · Pro Thermal Trick",
          time: "2 mins",
          actionPath: "Win + R  ➔  powercfg.cpl  ➔  Advanced power settings  ➔  Processor power management",
          command: "control powercfg.cpl,,1",
          substeps: [
            "Press **Win + R**, type `control powercfg.cpl,,1`, and press **Enter** to open **Advanced Power Settings**.",
            "Scroll down and expand **Processor power management (+)**, then expand **Maximum processor state (+)**.",
            "Change both **On battery** and **Plugged in** from `100%` to `99%`.",
            "Click **Apply** and **OK**."
          ],
          expectedResult: "Prevents aggressive voltage spikes from CPU Turbo Boost, running the laptop 10°C–15°C cooler and whisper-quiet during everyday work."
        },
        {
          title: "Blow Dust Out of Cooling Vents Safely",
          level: "Easy · Maintenance",
          time: "5 mins",
          actionPath: "Shut Down PC  ➔  Unplug Charger  ➔  Short Compressed Air Bursts",
          substeps: [
            "Turn off the laptop completely and unplug the power cable.",
            "Use a can of compressed air (or a soft brush) to clear dust from the bottom intake grille and side exhaust fins using short 1-second puffs."
          ],
          expectedResult: "Restores heat dissipation across the internal copper radiator fins."
        }
      ],
      mac: [
        {
          title: "Close High-Energy Impact Apps in Activity Monitor",
          level: "Easy · Activity Monitor",
          time: "2 mins",
          actionPath: "Cmd + Space  ➔  Activity Monitor  ➔  Energy Tab",
          substeps: [
            "Open **Activity Monitor**, click the **Energy** tab, and quit any app showing an Energy Impact above 50."
          ],
          expectedResult: "Stops thermal throttling on MacBooks."
        }
      ],
      linux: [
        {
          title: "Check Thermal Sensors & Enable Power Saver Governor",
          level: "Easy · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  sensors",
          command: "sensors",
          substeps: [
            "Run `sensors` to inspect CPU package temperatures."
          ],
          expectedResult: "Displays exact core temperatures."
        }
      ]
    },
    commands: [
      { label: "Open Advanced Processor Power Settings", cmd: "control powercfg.cpl,,1" },
      { label: "Generate Windows Power & Thermal Efficiency Report", cmd: "powercfg /energy" }
    ],
    whenToSeekHelp: "If the laptop is burning hot on one side but cold air (or no air at all) comes out of the exhaust vent, the internal cooling fan motor has failed or thermal paste has dried out and needs service.",
    prevention: "Never use a laptop directly on a blanket or mattress."
  },

  {
    id: "ISS-007",
    title: "Computer Won't Turn On, Black Screen, or Stuck in Boot Loop",
    category: "Boot & Startup",
    severity: "Critical",
    estTime: "10–20 mins",
    icon: "⚡",
    accentColor: "#fbbf24",
    keywords: [
      "wont turn on", "black screen", "blank screen", "boot loop", "no bootable device",
      "automatic repair loop", "stuck on logo", "power light on but black screen",
      "wont boot", "startup repair", "dead laptop"
    ],
    summary: "Pressing the power button does nothing, or the power light turns on with a completely black screen, or Windows loops on 'Preparing Automatic Repair'.",
    firstAid: "Number-1 Fix for 'Dead' or Black-Screen Laptops: Unplug the charger and all USB items, then press and HOLD the Power button down for 30 full seconds to drain static lockup.",
    quickShortcut: "Hold Power Button 30 Seconds   |   Win + Ctrl + Shift + B",
    causes: [
      "Static electricity lockup in the motherboard Embedded Controller (EC)",
      "Windows stuck projecting video to a disconnected HDMI/external monitor mode",
      "Plugged-in USB flash drive or external hard drive hijacking the BIOS boot order",
      "Corrupted Windows Boot Configuration Data (BCD) after a power outage"
    ],
    steps: {
      windows: [
        {
          title: "Perform a 30-Second Hard Power Drain (EC Reset)",
          level: "Easy · #1 Most Effective Fix",
          time: "2 mins",
          actionPath: "Unplug All Cables  ➔  Hold Power Button for 30 Seconds  ➔  Plug Charger & Power On",
          substeps: [
            "Unplug the **AC power charger** from the laptop.",
            "Unplug **every** connected device (USB mouse, flash drives, HDMI cable, SD card, headphones).",
            "If your laptop has a removable battery, unlatch and remove it (if sealed inside, leave it).",
            "Press and **hold the Power button down continuously for a full 30 seconds** (count slowly to 30). This drains residual static charge from motherboard capacitors.",
            "Release the button, wait 10 seconds, plug the **AC charger** directly into a wall socket, and press the **Power button** once."
          ],
          expectedResult: "Resets a locked motherboard power controller and wakes up 'dead' or black-screen laptops in over 60% of cases."
        },
        {
          title: "Wake Up a Black Screen When the Power Light Is ON",
          level: "Easy · Display Wakeup",
          time: "1 min",
          actionPath: "Press  Win + Ctrl + Shift + B   then   Win + P  ➔  Arrow Down  ➔  Enter",
          substeps: [
            "If you see the power LED or keyboard backlight lit up, or hear the fan spinning, your laptop IS running—only the screen signal is blank.",
            "First, check your keyboard's **Brightness Up** key (usually `F3`, `F6`, or `F12`).",
            "Press **Win + Ctrl + Shift + B** to force-restart the display driver.",
            "Wait 3 seconds, then press **Win + P**, press the **Down Arrow** key once, and press **Enter** (switches display projection back to *PC screen only*)."
          ],
          expectedResult: "Restores the built-in laptop screen if Windows was stuck on 'Second screen only' or deep sleep."
        },
        {
          title: "Run Automatic Startup Repair from Windows Recovery",
          level: "Intermediate · Boot Repair",
          time: "5 mins",
          actionPath: "WinRE Menu  ➔  Troubleshoot  ➔  Advanced options  ➔  Startup Repair",
          substeps: [
            "If the laptop turns on but gets stuck on the spinning circle or boot loop, hold the Power button for 10 seconds to turn it off, turn it back on, and repeat 2–3 times as soon as the logo appears until **Preparing Automatic Repair** loads.",
            "Click **Advanced options ➔ Troubleshoot ➔ Advanced options ➔ Startup Repair**.",
            "Let Windows diagnose and repair the startup files automatically."
          ],
          expectedResult: "Repairs missing boot loaders and broken startup registry entries."
        },
        {
          title: "Rebuild the Boot Sector via Recovery Command Prompt",
          level: "Advanced · WinRE Command",
          time: "3 mins",
          actionPath: "Troubleshoot  ➔  Advanced options  ➔  Command Prompt",
          command: "bootrec /fixmbr && bootrec /fixboot && bootrec /scanos && bootrec /rebuildbcd",
          substeps: [
            "Inside **Advanced options**, click **Command Prompt**.",
            "Type each `bootrec` command above and press **Enter**, then close the window and click **Continue to Windows**."
          ],
          expectedResult: "Fixes 'Bootmgr is missing' and 'No bootable device found' caused by boot sector corruption."
        }
      ],
      mac: [
        {
          title: "Perform Mac Power Cycle & Boot to Startup Options",
          level: "Easy · Hardware Reset",
          time: "2 mins",
          actionPath: "Hold Power 10s (Off)  ➔  Hold Power Until 'Loading Startup Options'",
          substeps: [
            "Press and hold the **Touch ID / Power button** for 10 seconds until the Mac is completely off.",
            "Press and hold the Power button again until **Loading startup options** appears, then run **Disk Utility ➔ First Aid**."
          ],
          expectedResult: "Recovers MacBooks stuck on a black screen or Apple logo."
        }
      ],
      linux: [
        {
          title: "Boot Recovery Kernel from GRUB Menu",
          level: "Intermediate · GRUB",
          time: "2 mins",
          actionPath: "Tap Esc / Hold Shift on Boot  ➔  Advanced Options  ➔  Recovery Mode",
          substeps: [
            "Hold **Shift** (BIOS) or tap **Esc** (UEFI) right after powering on to reveal the GRUB menu.",
            "Choose **Advanced options** and select a recovery kernel or run `fsck`."
          ],
          expectedResult: "Recovers systems blocked by a broken graphics driver or dirty root filesystem."
        }
      ]
    },
    commands: [
      { label: "Rebuild Windows Master Boot Record & BCD (In Recovery CMD)", cmd: "bootrec /fixmbr && bootrec /fixboot && bootrec /rebuildbcd" },
      { label: "Undo Pending Broken Windows Update (In Recovery CMD)", cmd: "dism /Image:C:\\ /Cleanup-Image /RevertPendingActions" }
    ],
    whenToSeekHelp: "If the charging LED light next to the power jack does not light up at all even after trying a different wall socket, test with a compatible charger to rule out a broken AC adapter cord.",
    prevention: "Always leave USB flash drives unplugged when shutting down or restarting your laptop."
  },

  {
    id: "ISS-008",
    title: "No Sound / Audio Not Working or Microphone Not Detected",
    category: "Audio & Display",
    severity: "Medium",
    estTime: "5–10 mins",
    icon: "🔊",
    accentColor: "#2dd4bf",
    keywords: [
      "no sound", "audio not working", "speaker not working", "red x on speaker",
      "no audio output device is installed", "microphone not working", "headphones not detected",
      "sound muted", "realtek audio"
    ],
    summary: "Your laptop speakers or plugged-in headphones play no sound, or the volume icon shows a red 'X'.",
    firstAid: "Fastest Check: Press Win + Ctrl + V on your keyboard right now! That opens the Windows Sound Output menu—make sure 'Speakers (Realtek / High Definition Audio)' is selected instead of an external monitor.",
    quickShortcut: "Win + Ctrl + V   (Sound Output Menu)",
    causes: [
      "Windows switched audio output to an HDMI monitor or disconnected Bluetooth device",
      "The Windows Audio background service (`Audiosrv`) hung after sleep",
      "Audio enhancement filters conflicting with the Realtek/Intel Smart Sound driver",
      "Microphone access turned off under Windows Privacy Settings"
    ],
    steps: {
      windows: [
        {
          title: "Select the Correct Speaker / Headphone Output Device",
          level: "Easy · 15-Second Fix",
          time: "15 secs",
          actionPath: "Press  Win + Ctrl + V  ➔  Select Speakers / Headphones",
          substeps: [
            "Press **Win + Ctrl + V** together on your keyboard.",
            "Look at the list of **Output devices**.",
            "Click on **Speakers (Realtek Audio)** or your **Headphones**, and drag the volume slider to **70%**."
          ],
          expectedResult: "Immediately restores audio when Windows accidentally routed sound to another device."
        },
        {
          title: "Restart the Windows Audio Service",
          level: "Easy · Admin Command",
          time: "1 min",
          actionPath: "Admin Command Prompt  ➔  net stop Audiosrv && net start Audiosrv",
          command: "net stop Audiosrv && net start Audiosrv",
          substeps: [
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and choose **Run as administrator**.",
            "Copy and run the command above to restart the Windows Audio engine."
          ],
          expectedResult: "Clears a frozen audio service or red 'X' on the speaker icon without rebooting."
        },
        {
          title: "Turn Off Audio Enhancements (Fixes Crackling or Silent Speakers)",
          level: "Easy · Sound Control Panel",
          time: "2 mins",
          actionPath: "Press  Win + R  ➔  mmsys.cpl  ➔  Speakers Properties  ➔  Enhancements",
          command: "mmsys.cpl",
          substeps: [
            "Press **Win + R**, type `mmsys.cpl`, and press **Enter**.",
            "On the **Playback** tab, double-click your active **Speakers** (with the green checkmark).",
            "Click the **Enhancements** (or **Advanced**) tab.",
            "Check **Disable all enhancements** (or uncheck *Enable audio enhancements*) and click **OK**."
          ],
          expectedResult: "Fixes silent output or muffled audio after a Windows update."
        },
        {
          title: "Reinstall the Sound Driver Automatically via Device Manager",
          level: "Intermediate · Device Manager",
          time: "3 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Sound, video and game controllers",
          substeps: [
            "Press **Win + X** and click **Device Manager**.",
            "Expand **Sound, video and game controllers**.",
            "Right-click **Realtek(R) Audio** (or **High Definition Audio Device**) and click **Uninstall device**.",
            "*(Important: Do NOT check 'Attempt to remove the driver for this device')*.",
            "Click **Uninstall**, then restart your laptop—Windows will automatically install a fresh working copy of the sound driver on startup."
          ],
          expectedResult: "Restores missing or corrupted audio drivers."
        }
      ],
      mac: [
        {
          title: "Restart macOS CoreAudio Engine",
          level: "Easy · Terminal",
          time: "30 secs",
          actionPath: "Terminal  ➔  sudo killall coreaudiod",
          command: "sudo killall coreaudiod",
          substeps: [
            "Check **System Settings ➔ Sound ➔ Output** to verify Internal Speakers are selected, or run the command above in Terminal."
          ],
          expectedResult: "Reinitializes macOS sound output immediately."
        }
      ],
      linux: [
        {
          title: "Restart PipeWire / PulseAudio Service",
          level: "Easy · Terminal",
          time: "30 secs",
          actionPath: "Terminal  ➔  systemctl --user restart pipewire",
          command: "systemctl --user restart pipewire pipewire-pulse",
          substeps: [
            "Run the command above or check muted channels by running `alsamixer`."
          ],
          expectedResult: "Restores Linux desktop audio."
        }
      ]
    },
    commands: [
      { label: "Open Classic Sound Control Panel", cmd: "mmsys.cpl" },
      { label: "Restart Windows Audio Engine (Admin)", cmd: "net stop Audiosrv && net start Audiosrv" },
      { label: "Launch Windows Audio Troubleshooter", cmd: "msdt.exe /id AudioPlaybackDiagnostic" }
    ],
    whenToSeekHelp: "If wired headphones work fine when plugged into the headphone jack, but the built-in laptop speakers make zero sound even in BIOS diagnostics, the internal speaker ribbon cable may be loose.",
    prevention: "If your microphone isn't working in Zoom/WhatsApp/Browser, check **Win + I ➔ Privacy & security ➔ Microphone** and ensure *Let apps access your microphone* is turned ON."
  },

  {
    id: "ISS-009",
    title: "Virus Pop-Up Alerts, Malware Infection, or Browser Hijacked",
    category: "Security & Malware",
    severity: "Critical",
    estTime: "15–20 mins",
    icon: "🛡️",
    accentColor: "#f43f5e",
    keywords: [
      "virus", "malware", "pop up ads", "hacked", "ransomware", "trojan",
      "browser hijacked", "fake virus alert", "mcafee popup", "norton popup",
      "unwanted notifications", "adware"
    ],
    summary: "Scary pop-ups appear in the bottom-right corner claiming '5 Viruses Detected — Renew McAfee/Norton Now!', or your browser opens unwanted spam tabs.",
    firstAid: "Important Truth: 85% of scary 'McAfee / Windows Defender Virus Detected' pop-ups in the bottom-right corner are FAKE browser notifications from a website where 'Allow' was clicked—NOT an actual system virus! Never call any phone number or click any link on those pop-ups.",
    quickShortcut: "Win + R  ➔  mrt.exe",
    causes: [
      "Accidentally clicking 'Allow' on a deceptive website notification prompt in Chrome or Edge",
      "A rogue browser extension hijacking your default search engine and new tab page",
      "Adware or Trojan bundled inside a freeware / cracked software download"
    ],
    steps: {
      windows: [
        {
          title: "Remove Fake Browser Notification Pop-Ups (Stops Corner Alerts Instantly)",
          level: "Easy · #1 Most Common Fix",
          time: "2 mins",
          actionPath: "Chrome / Edge Settings  ➔  Privacy and security  ➔  Site Settings  ➔  Notifications",
          substeps: [
            "Open **Google Chrome** or **Microsoft Edge**.",
            "Paste `chrome://settings/content/notifications` (for Chrome) or `edge://settings/content/notifications` (for Edge) into the top address bar and press **Enter**.",
            "Look under the **Allowed to send notifications** list.",
            "Click the three dots `•••` next to every strange or unfamiliar website link and select **Remove** or **Block**."
          ],
          expectedResult: "Permanently stops fake bottom-right antivirus scare pop-ups."
        },
        {
          title: "Delete Suspicious Browser Extensions & Reset Browser",
          level: "Easy · Browser Cleanup",
          time: "2 mins",
          actionPath: "Address Bar  ➔  chrome://extensions  or  edge://extensions",
          substeps: [
            "Type `chrome://extensions` or `edge://extensions` into your browser address bar and press **Enter**.",
            "Click **Remove** on any extension you did not intentionally install (such as 'PDF Converter Search', 'Coupon Finder', etc.).",
            "Next, click **Reset settings** in the left menu of browser settings and click **Restore settings to their original defaults**."
          ],
          expectedResult: "Restores your original Google/Bing search engine and stops spam tabs from opening."
        },
        {
          title: "Run Microsoft Malicious Software Removal Tool (MRT)",
          level: "Easy · Built-In Microsoft Scanner",
          time: "5 mins",
          actionPath: "Press  Win + R  ➔  Type  mrt  ➔  Press  Enter",
          command: "mrt.exe",
          substeps: [
            "Press **Win + R**, type `mrt`, and press **Enter** (click **Yes** on the User Account Control prompt).",
            "Click **Next**, select **Quick scan**, and click **Next** to scan and remove active trojans."
          ],
          expectedResult: "Neutralizes known Windows malware families."
        },
        {
          title: "Run Microsoft Defender Offline Scan (Removes Deep Rootkits)",
          level: "Intermediate · Deep Security Scan",
          time: "10 mins",
          actionPath: "Windows Security  ➔  Virus & threat protection  ➔  Scan options  ➔  Microsoft Defender Offline scan",
          command: "powershell \"Start-MpScan -ScanType QuickScan\"",
          substeps: [
            "Press the **Start Key**, type `Windows Security`, and open it.",
            "Click **Virus & threat protection ➔ Scan options**.",
            "Select **Microsoft Defender Offline scan** and click **Scan now**.",
            "Your PC will restart and scan the hard drive before Windows even loads, removing stubborn malware."
          ],
          expectedResult: "Wipes persistent malware that hides while Windows is running."
        }
      ],
      mac: [
        {
          title: "Remove Malicious Safari Notifications & Configuration Profiles",
          level: "Easy · Safari & System Settings",
          time: "2 mins",
          actionPath: "Safari  ➔  Settings  ➔  Websites  ➔  Notifications",
          substeps: [
            "Open **Safari ➔ Settings ➔ Websites ➔ Notifications** and remove unknown websites.",
            "Also check **System Settings ➔ Privacy & Security ➔ Profiles** and delete any unknown profile."
          ],
          expectedResult: "Removes macOS browser hijackers and fake virus pop-ups."
        }
      ],
      linux: [
        {
          title: "Reset Browser Profile & Audit Autostart Scripts",
          level: "Easy · Terminal",
          time: "2 mins",
          actionPath: "ls -la ~/.config/autostart/",
          command: "ls -la ~/.config/autostart/",
          substeps: [
            "Check your browser's notification permissions and inspect `~/.config/autostart/` for unknown `.desktop` entries."
          ],
          expectedResult: "Verifies no unauthorized user-level startup scripts exist."
        }
      ]
    },
    commands: [
      { label: "Launch Microsoft Malicious Software Removal Tool", cmd: "mrt.exe" },
      { label: "Run Windows Defender Quick Virus Scan", cmd: "powershell \"Start-MpScan -ScanType QuickScan\"" }
    ],
    whenToSeekHelp: "If you accidentally typed your password or bank card details into a pop-up window, change your email and banking passwords immediately from a clean phone.",
    prevention: "Turn OFF 'Sites can ask to send notifications' inside your browser's Notification Settings."
  },

  {
    id: "ISS-010",
    title: "Laptop Battery Draining Fast or 'Plugged In, Not Charging'",
    category: "Battery & Hardware",
    severity: "Medium",
    estTime: "10 mins",
    icon: "🔋",
    accentColor: "#10b981",
    keywords: [
      "battery draining fast", "plugged in not charging", "battery dies quickly",
      "battery health", "charger not working", "battery stuck at 0%", "battery report"
    ],
    summary: "Your battery loses charge rapidly, or the battery icon says 'Plugged in, not charging' (or stops charging at 80%).",
    firstAid: "Note on 80% Charge Limit: If your battery stops charging at exactly 80%, that is a Battery Care feature in Lenovo Vantage / ASUS MyASUS / Dell Power Manager designed to double your battery's lifespan—not a fault!",
    quickShortcut: "powercfg /batteryreport",
    causes: [
      "Natural battery cell aging (Full Charge Capacity has degraded below 50% of Design Capacity)",
      "Glitched Microsoft ACPI Battery Control driver in Device Manager",
      "High screen brightness, 120Hz/144Hz refresh rate, and background apps draining power"
    ],
    steps: {
      windows: [
        {
          title: "Generate Your Official Windows Battery Health Report",
          level: "Easy · 30-Second Diagnostic",
          time: "1 min",
          actionPath: "Command Prompt  ➔  powercfg /batteryreport",
          command: "powercfg /batteryreport /output \"%USERPROFILE%\\Desktop\\battery_report.html\"",
          substeps: [
            "Press the **Start Key**, type `cmd`, and press **Enter**.",
            "Copy and paste the command above and press **Enter**.",
            "Minimize your windows, look on your **Desktop** for a new file named **`battery_report.html`**, and double-click it to open it in your browser.",
            "Look under **Installed batteries** and compare **DESIGN CAPACITY** vs. **FULL CHARGE CAPACITY** (e.g., if Design is 50,000 mWh and Full Charge is 18,000 mWh, the physical battery holds only 36% of its original charge)."
          ],
          expectedResult: "Shows the exact health percentage and cycle wear of your physical battery."
        },
        {
          title: "Reinitialize the ACPI Battery Driver (Fixes 'Plugged In, Not Charging')",
          level: "Easy · Device Manager",
          time: "2 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Batteries  ➔  Uninstall ACPI Battery",
          substeps: [
            "Press **Win + X** and click **Device Manager**.",
            "Expand the **Batteries** category.",
            "Right-click **Microsoft ACPI-Compliant Control Method Battery** and click **Uninstall device**.",
            "At the top menu bar of Device Manager, click **Action ➔ Scan for hardware changes**.",
            "Windows will immediately re-detect the battery and resume normal charging."
          ],
          expectedResult: "Resets communication between Windows and the battery charging circuit."
        },
        {
          title: "Block Background Apps from Draining Battery",
          level: "Easy · Settings",
          time: "2 mins",
          actionPath: "Win + I  ➔  System  ➔  Power & battery  ➔  Battery usage",
          substeps: [
            "Press **Win + I** and go to **System ➔ Power & battery**.",
            "Click **Battery usage** to expand the list of apps using the most battery over the last 24 hours.",
            "Click the three dots `•••` next to any heavy background app and select **Manage background activity ➔ Never**."
          ],
          expectedResult: "Extends battery runtime by 30–60 minutes per charge."
        }
      ],
      mac: [
        {
          title: "Check MacBook Cycle Count & Battery Condition",
          level: "Easy · System Information",
          time: "1 min",
          actionPath: "Hold Option + Apple Menu ()  ➔  System Information  ➔  Power",
          substeps: [
            "Hold the **Option (⌥)** key, click the **Apple Menu ()**, and select **System Information ➔ Power**.",
            "Check **Cycle Count** and **Maximum Capacity %**."
          ],
          expectedResult: "Shows official Apple battery health status."
        }
      ],
      linux: [
        {
          title: "Check Battery Wear via upower",
          level: "Easy · Terminal",
          time: "1 min",
          actionPath: "Terminal  ➔  upower -i",
          command: "upower -i /org/freedesktop/UPower/devices/battery_BAT0",
          substeps: [
            "Run the command above in Terminal and look at the `capacity:` percentage line."
          ],
          expectedResult: "Outputs exact battery health percentage."
        }
      ]
    },
    commands: [
      { label: "Save Full Battery Health Report to Your Desktop", cmd: "powercfg /batteryreport /output \"%USERPROFILE%\\Desktop\\battery_report.html\"" },
      { label: "See What Is Keeping Your Laptop Awake", cmd: "powercfg /requests" }
    ],
    whenToSeekHelp: "If the touchpad or keyboard starts bulging upward, stop using the battery immediately—a swollen lithium-ion battery must be replaced safely by a technician.",
    prevention: "Keep screen brightness around 50%–60% on battery and enable Energy Saver automatically at 30%."
  },

  {
    id: "ISS-011",
    title: "USB Not Recognized, Touchpad, Keyboard, Mouse, or Printer Not Working",
    category: "Peripherals & USB",
    severity: "Medium",
    estTime: "5–10 mins",
    icon: "🖱️",
    accentColor: "#38bdf8",
    keywords: [
      "usb not recognized", "keyboard not working", "mouse not working", "touchpad not working",
      "printer offline", "printer not printing", "usb port not working", "bluetooth not working"
    ],
    summary: "A plugged-in USB flash drive, mouse, keyboard, or printer does not respond, or your laptop's built-in touchpad stopped moving the cursor.",
    firstAid: "Touchpad Quick Fix: Most laptops have a Touchpad On/Off hotkey on the top row (F6, F7, F8, or F9 with a little trackpad icon). Press Fn + that Function key once to re-enable your touchpad!",
    quickShortcut: "Win + X  ➔  Device Manager   |   Win + I  ➔  Bluetooth & devices",
    causes: [
      "Accidental press of the Touchpad Lock function key on the keyboard",
      "Windows USB Selective Suspend cutting power to USB ports",
      "A single corrupted print job jamming the Windows Print Spooler service"
    ],
    steps: {
      windows: [
        {
          title: "Re-Enable a Disabled Laptop Touchpad Using Only the Keyboard",
          level: "Easy · No Mouse Required",
          time: "1 min",
          actionPath: "Press  Win + I  ➔  Type  Touchpad settings  ➔  Press  Enter  ➔  Press  Spacebar",
          substeps: [
            "First, look at your keyboard's top function keys (`F5` through `F10`) for a small rectangle icon and press `Fn + [That Key]`.",
            "If still disabled, press the **Windows Key**, type `Touchpad settings`, and press **Enter**.",
            "Press the **Spacebar** once on your keyboard to toggle the **Touchpad** switch from **Off** to **On**."
          ],
          expectedResult: "Restores touchpad movement immediately without needing an external mouse."
        },
        {
          title: "Fix 'USB Device Not Recognized' by Disabling USB Selective Suspend",
          level: "Easy · Power & Device Manager",
          time: "2 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Universal Serial Bus controllers",
          substeps: [
            "Unplug the USB device, wait 5 seconds, and plug it into a **different USB port** directly on the laptop (avoid unpowered USB hubs).",
            "Press **Win + X** and open **Device Manager**.",
            "Expand **Universal Serial Bus controllers** at the bottom.",
            "Right-click each **USB Root Hub** ➔ **Properties ➔ Power Management tab** ➔ UNCHECK **Allow the computer to turn off this device to save power** ➔ click **OK**."
          ],
          expectedResult: "Prevents Windows from cutting power to USB flash drives, mice, and external hard drives."
        },
        {
          title: "Fix a Printer Stuck 'Offline' or Not Printing",
          level: "Easy · One-Click Spooler Reset",
          time: "1 min",
          actionPath: "Admin Command Prompt  ➔  Reset Print Spooler",
          command: "net stop spooler && del /Q /F /S \"%systemroot%\\System32\\Spool\\Printers\\*.*\" && net start spooler",
          substeps: [
            "Open **Command Prompt as Administrator**.",
            "Copy and run the Print Spooler reset command above.",
            "This stops the print service, deletes the stuck print job blocking the queue, and restarts the printer service fresh."
          ],
          expectedResult: "Clears jammed print queues and brings the printer back online."
        }
      ],
      mac: [
        {
          title: "Reset macOS Printing System or Reconnect USB",
          level: "Easy · System Settings",
          time: "1 min",
          actionPath: "System Settings  ➔  Printers & Scanners  ➔  Right-Click  ➔  Reset printing system",
          substeps: [
            "In **System Settings ➔ Printers & Scanners**, right-click the printer list and choose **Reset printing system**."
          ],
          expectedResult: "Clears stuck CUPS print queues on macOS."
        }
      ],
      linux: [
        {
          title: "Verify USB Hardware Detection with lsusb",
          level: "Easy · Terminal",
          time: "1 min",
          actionPath: "Terminal  ➔  lsusb",
          command: "lsusb",
          substeps: [
            "Run `lsusb` in Terminal to verify the USB device is detected on the bus."
          ],
          expectedResult: "Lists all connected USB hardware IDs."
        }
      ]
    },
    commands: [
      { label: "Clear Jammed Printer Queue & Restart Spooler (Admin)", cmd: "net stop spooler && del /Q /F /S \"%systemroot%\\System32\\Spool\\Printers\\*.*\" && net start spooler" },
      { label: "Open Device Manager", cmd: "devmgmt.msc" }
    ],
    whenToSeekHelp: "If a USB flash drive does not light up or show in Disk Management (`diskmgmt.msc`) on two different computers, the USB stick's controller chip has physically failed.",
    prevention: "Always click 'Safely Remove Hardware' before unplugging external drives."
  },

  {
    id: "ISS-012",
    title: "Windows Update Stuck, Failing with Error Code, or Rollback Loop",
    category: "Windows & Software",
    severity: "Medium",
    estTime: "10–15 mins",
    icon: "🔄",
    accentColor: "#a78bfa",
    keywords: [
      "windows update failed", "update stuck", "0x80070002", "0x800f081f", "0x80240034",
      "undoing changes made to your computer", "update error", "cant install update"
    ],
    summary: "Windows Update hangs at 0% or 100%, fails with an error code (0x80070002, 0x800f081f), or keeps rebooting with 'Undoing changes made to your computer'.",
    firstAid: "Before retrying a failed Windows Update, make sure your C: drive has at least 15 GB of free storage space!",
    quickShortcut: "Win + I  ➔  System  ➔  Troubleshoot  ➔  Other troubleshooters",
    causes: [
      "Half-downloaded corrupted update files sitting inside C:\\Windows\\SoftwareDistribution",
      "Frozen Windows Update (`wuauserv`) or BITS background service",
      "Not enough free space on C: drive to unpack the update archive"
    ],
    steps: {
      windows: [
        {
          title: "Run the Built-In Windows Update Troubleshooter",
          level: "Easy · Built-In Tool",
          time: "2 mins",
          actionPath: "Win + I  ➔  System  ➔  Troubleshoot  ➔  Other troubleshooters  ➔  Windows Update",
          substeps: [
            "Press **Win + I** to open **Settings**.",
            "Click **System ➔ Troubleshoot ➔ Other troubleshooters**.",
            "Find **Windows Update** and click the **Run** button next to it."
          ],
          expectedResult: "Automatically detects and resets stuck update flags."
        },
        {
          title: "Clear Corrupted Windows Update Download Cache",
          level: "Intermediate · One-Click Admin Command",
          time: "2 mins",
          actionPath: "Start Menu  ➔  Type  cmd  ➔  Run as administrator",
          command: "net stop wuauserv && net stop bits && del /f /s /q %windir%\\SoftwareDistribution\\Download\\*.* && net start bits && net start wuauserv",
          substeps: [
            "Press the **Start Key**, type `cmd`, right-click **Command Prompt**, and choose **Run as administrator**.",
            "Copy and paste the command above and press **Enter**.",
            "This stops the update service, wipes corrupted partial downloads, and restarts the service cleanly."
          ],
          expectedResult: "Fixes 0x80070002, 0x80240034, and updates stuck at 0% or 100%."
        },
        {
          title: "Repair Component Store with DISM Before Retrying Update",
          level: "Intermediate · Admin Command",
          time: "5 mins",
          actionPath: "Admin Command Prompt  ➔  DISM /RestoreHealth",
          command: "DISM /Online /Cleanup-Image /RestoreHealth",
          substeps: [
            "In **Command Prompt (Admin)**, run `DISM /Online /Cleanup-Image /RestoreHealth`.",
            "Once it reaches 100%, restart your PC and check **Settings ➔ Windows Update** again."
          ],
          expectedResult: "Repairs broken update manifests that cause 'Undoing changes made to your computer'."
        }
      ],
      mac: [
        {
          title: "Run macOS Software Update from Terminal",
          level: "Easy · Terminal",
          time: "5 mins",
          actionPath: "Terminal  ➔  softwareupdate --install --all",
          command: "sudo softwareupdate --install --all",
          substeps: [
            "Open Terminal and run the command above to bypass a stuck System Settings update screen."
          ],
          expectedResult: "Downloads and installs pending macOS updates directly."
        }
      ],
      linux: [
        {
          title: "Repair Interrupted Package Manager Lock",
          level: "Easy · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  sudo dpkg --configure -a",
          command: "sudo dpkg --configure -a && sudo apt --fix-broken install",
          substeps: [
            "Run the command above in Terminal to complete interrupted package installations."
          ],
          expectedResult: "Restores clean apt/dpkg update state."
        }
      ]
    },
    commands: [
      { label: "Reset Windows Update Services & Clear Cache (Admin)", cmd: "net stop wuauserv && net stop bits && del /f /s /q %windir%\\SoftwareDistribution\\Download\\*.* && net start bits && net start wuauserv" },
      { label: "Repair Windows Component Store (Admin)", cmd: "DISM /Online /Cleanup-Image /RestoreHealth" }
    ],
    whenToSeekHelp: "If a specific cumulative update keeps failing even after clearing the cache, download the standalone `.msu` installer from the official Microsoft Update Catalog (`catalog.update.microsoft.com`).",
    prevention: "Keep 15+ GB free on your C: drive and never force-off the laptop while 'Working on updates' is on screen."
  },

  {
    id: "ISS-013",
    title: "Bluetooth Won't Connect or Keeps Disconnecting",
    category: "Bluetooth & Devices",
    severity: "Medium",
    estTime: "5–10 mins",
    icon: "🔗",
    accentColor: "#2456ce",
    keywords: [
      "bluetooth not working", "bluetooth won't connect", "bluetooth not connecting",
      "bluetooth device keeps disconnecting", "bluetooth missing", "pairing failed",
      "bluetooth headphones not connecting", "wireless mouse won't connect",
      "bluetooth toggle missing", "can't pair bluetooth"
    ],
    summary: "Headphones, speakers, a mouse, or another Bluetooth device will not pair, cannot be found, or disconnects repeatedly.",
    firstAid: "Make sure the accessory is charged and in pairing mode, then turn Bluetooth off and back on on your computer. If it is already connected to your phone, disconnect it there first.",
    quickShortcut: "Win + I  ➔  Bluetooth & devices",
    causes: [
      "The accessory is already paired to another phone or computer",
      "A stale pairing record or disabled Bluetooth adapter",
      "Power-saving settings or an outdated adapter driver interrupting the connection"
    ],
    steps: {
      windows: [
        {
          title: "Remove the Old Pairing and Pair the Device Again",
          level: "Easy · Bluetooth Settings",
          time: "2 mins",
          actionPath: "Win + I  ➔  Bluetooth & devices",
          substeps: [
            "Charge the accessory, put it into pairing mode, and disconnect it from any phone or other computer it has used before.",
            "Open **Settings ➔ Bluetooth & devices ➔ Devices**.",
            "Select the problem device, choose **Remove device**, and confirm.",
            "Choose **Add device ➔ Bluetooth**, then select the accessory when it appears."
          ],
          expectedResult: "Creates a fresh pairing and clears a corrupted or outdated connection."
        },
        {
          title: "Run the Bluetooth Troubleshooter",
          level: "Easy · Built-In Tool",
          time: "3 mins",
          actionPath: "Win + I  ➔  System  ➔  Troubleshoot  ➔  Other troubleshooters",
          substeps: [
            "Open **Settings ➔ System ➔ Troubleshoot ➔ Other troubleshooters**.",
            "Choose **Bluetooth ➔ Run** and follow the suggested fixes.",
            "Restart the computer if Windows asks you to, then try pairing again."
          ],
          expectedResult: "Detects common adapter, service, and configuration problems automatically."
        },
        {
          title: "Check the Bluetooth Adapter in Device Manager",
          level: "Intermediate · Device Manager",
          time: "3 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Bluetooth",
          substeps: [
            "Press **Win + X** and open **Device Manager**.",
            "Expand **Bluetooth**. If the adapter is disabled, right-click it and choose **Enable device**.",
            "If it is enabled, choose **Update driver ➔ Search automatically for drivers**.",
            "Restart Windows and try connecting the accessory again."
          ],
          expectedResult: "Restores a disabled adapter or installs an available driver update."
        }
      ],
      mac: [
        {
          title: "Forget and Re-Pair the Bluetooth Accessory",
          level: "Easy · System Settings",
          time: "2 mins",
          actionPath: "Apple Menu  ➔  System Settings  ➔  Bluetooth",
          substeps: [
            "Charge the accessory and disconnect it from other nearby devices.",
            "Open **Apple Menu ➔ System Settings ➔ Bluetooth**.",
            "Use the device details menu to **Forget This Device**, then put the accessory back into pairing mode.",
            "Select **Connect** when it appears in the nearby devices list."
          ],
          expectedResult: "Refreshes the pairing record and reconnects the accessory."
        },
        {
          title: "Restart Bluetooth and Install macOS Updates",
          level: "Easy · Settings",
          time: "5 mins",
          actionPath: "System Settings  ➔  General  ➔  Software Update",
          substeps: [
            "Turn Bluetooth off in **System Settings**, wait 10 seconds, and turn it on again.",
            "Restart your Mac and test the accessory before opening other apps.",
            "Open **System Settings ➔ General ➔ Software Update** and install any available macOS update."
          ],
          expectedResult: "Restarts the Bluetooth stack and applies available compatibility fixes."
        }
      ],
      linux: [
        {
          title: "Unblock Bluetooth and Restart Its Service",
          level: "Intermediate · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  rfkill list bluetooth",
          command: "rfkill list bluetooth && sudo rfkill unblock bluetooth && sudo systemctl restart bluetooth",
          substeps: [
            "Open Terminal and run `rfkill list bluetooth` to check whether Bluetooth is blocked.",
            "Run the command above to unblock Bluetooth and restart its service.",
            "Open your desktop's Bluetooth settings and pair the accessory again."
          ],
          expectedResult: "Clears a software block and restarts the BlueZ Bluetooth service."
        },
        {
          title: "Remove the Stale Pairing with Bluetooth Settings",
          level: "Easy · System Settings",
          time: "2 mins",
          actionPath: "System Settings  ➔  Bluetooth",
          substeps: [
            "Open **Settings ➔ Bluetooth** and remove or forget the affected device.",
            "Put the accessory into pairing mode and select it from the available devices.",
            "If it is not listed, restart the computer and check that Bluetooth is not disabled by a hardware switch or airplane mode."
          ],
          expectedResult: "Replaces the saved pairing and checks for common radio blocks."
        }
      ]
    },
    commands: [
      { label: "Open Windows Bluetooth Settings", cmd: "start ms-settings:bluetooth" },
      { label: "Open Device Manager", cmd: "devmgmt.msc" }
    ],
    whenToSeekHelp: "If the Bluetooth adapter is missing from Device Manager after installing the computer manufacturer's driver and restarting, the internal adapter may need service.",
    prevention: "Keep the accessory charged, disconnect it from devices you are not using, and install Bluetooth drivers only from your computer manufacturer's support page."
  },

  {
    id: "ISS-014",
    title: "Webcam or Camera Not Working / Not Detected",
    category: "Camera & Privacy",
    severity: "Medium",
    estTime: "5–10 mins",
    icon: "📷",
    accentColor: "#2456ce",
    keywords: [
      "camera not working", "webcam not working", "camera not detected",
      "webcam not detected", "camera black screen", "camera permission",
      "webcam black screen", "integrated camera disabled", "camera unavailable", "webcam not showing",
      "0xa00f4244", "camera app error"
    ],
    summary: "The built-in or USB camera shows a black screen, is missing from a video call, or reports that no camera is detected.",
    firstAid: "Open the laptop's camera privacy shutter or remove its lens cover, then close other video-call apps that may already be using the camera.",
    quickShortcut: "Win + I  ➔  Privacy & security  ➔  Camera",
    causes: [
      "Camera privacy permission is off or a physical shutter is closed",
      "Another app is using the camera or the camera app is stuck",
      "A disabled camera device or outdated camera driver"
    ],
    steps: {
      windows: [
        {
          title: "Check the Camera Shutter and App Permissions",
          level: "Easy · Privacy Settings",
          time: "2 mins",
          actionPath: "Win + I  ➔  Privacy & security  ➔  Camera",
          substeps: [
            "Open the camera's physical privacy shutter or remove its cover. For a USB webcam, reconnect it directly to another USB port.",
            "Open **Settings ➔ Privacy & security ➔ Camera**.",
            "Turn on **Camera access** and **Let apps access your camera**.",
            "Make sure access is enabled for the app you use, then close other video-call apps and test the camera."
          ],
          expectedResult: "Allows the selected app to use the camera and rules out a closed shutter."
        },
        {
          title: "Check and Refresh the Camera Device",
          level: "Intermediate · Device Manager",
          time: "3 mins",
          actionPath: "Win + X  ➔  Device Manager  ➔  Cameras",
          substeps: [
            "Press **Win + X** and open **Device Manager**.",
            "Expand **Cameras** (or **Imaging devices**). If the camera is disabled, right-click and choose **Enable device**.",
            "If it is enabled, choose **Update driver ➔ Search automatically for drivers**.",
            "If the issue started after a driver update, open **Properties ➔ Driver ➔ Roll Back Driver** when that option is available."
          ],
          expectedResult: "Re-enables the camera or restores a compatible driver."
        },
        {
          title: "Repair the Windows Camera App",
          level: "Easy · App Settings",
          time: "2 mins",
          actionPath: "Win + I  ➔  Apps  ➔  Installed apps  ➔  Camera  ➔  Advanced options",
          substeps: [
            "Close the Camera app and any video-call apps.",
            "Open **Settings ➔ Apps ➔ Installed apps**, find **Camera**, and choose **Advanced options**.",
            "Select **Repair** and test the camera. If it still fails, select **Reset** and test again."
          ],
          expectedResult: "Repairs corrupted Camera app data without changing your personal files."
        }
      ],
      mac: [
        {
          title: "Allow Camera Access for the Video App",
          level: "Easy · Privacy Settings",
          time: "2 mins",
          actionPath: "Apple Menu  ➔  System Settings  ➔  Privacy & Security  ➔  Camera",
          substeps: [
            "Open **Apple Menu ➔ System Settings ➔ Privacy & Security ➔ Camera**.",
            "Enable access for the video-call app you want to use.",
            "Quit and reopen that app so it can request camera access again.",
            "Check **Screen Time ➔ Content & Privacy** if camera access is still restricted."
          ],
          expectedResult: "Grants the selected app permission to use the camera."
        },
        {
          title: "Close Apps Using the Camera and Restart Your Mac",
          level: "Easy · App Check",
          time: "3 mins",
          actionPath: "Apple Menu  ➔  Force Quit",
          substeps: [
            "Quit other video-call, recording, and browser apps that could be using the camera.",
            "Choose **Apple Menu ➔ Restart**, then open only the app you want to test.",
            "Install any available macOS update from **System Settings ➔ General ➔ Software Update**."
          ],
          expectedResult: "Releases the camera for the correct app and applies available system fixes."
        }
      ],
      linux: [
        {
          title: "Check Whether Linux Detects the Camera",
          level: "Easy · Terminal",
          time: "2 mins",
          actionPath: "Terminal  ➔  ls -l /dev/video*",
          command: "ls -l /dev/video*",
          substeps: [
            "Open Terminal and run the command above.",
            "If a `/dev/video` device is listed, open your desktop's privacy settings and allow camera access for the app.",
            "If no video device is listed, reconnect the USB camera or restart the computer and check again."
          ],
          expectedResult: "Confirms whether the operating system can see a camera device."
        },
        {
          title: "Check Camera Access and Close Other Video Apps",
          level: "Easy · Privacy Settings",
          time: "2 mins",
          actionPath: "System Settings  ➔  Privacy  ➔  Camera",
          substeps: [
            "Close other video-call and recording apps, then reopen the app you want to use.",
            "Check your desktop environment's **Privacy ➔ Camera** controls and allow access if prompted.",
            "For a USB camera, reconnect it directly to another port and check whether it appears in the app."
          ],
          expectedResult: "Frees the camera for the app and restores any blocked permission."
        }
      ]
    },
    commands: [
      { label: "Open Windows Camera Privacy Settings", cmd: "start ms-settings:privacy-webcam" },
      { label: "Open Device Manager", cmd: "devmgmt.msc" }
    ],
    whenToSeekHelp: "If the camera is absent from Device Manager after checking the shutter, permissions, and manufacturer driver, or the lens is physically damaged, contact the computer manufacturer or a repair technician.",
    prevention: "Use the camera shutter when the camera is not needed, and grant camera access only to apps you trust."
  }
];

window.WIZARD_TREE = {
  start: {
    question: "What is the main symptom your computer is experiencing right now?",
    options: [
      { label: "💾 Storage / C: Drive is Full or Low Disk Space warning", targetIssue: "ISS-001" },
      { label: "🧊 Screen / Mouse is Frozen or Apps say 'Not Responding'", nextNode: "freeze_type" },
      { label: "🟦 Blue Screen of Death (BSOD) / Stop Code Restart", targetIssue: "ISS-003" },
      { label: "📶 Wi-Fi / Internet is not connecting or says 'No Internet'", targetIssue: "ISS-005" },
      { label: "⚡ Computer won't turn on, Black Screen, or Stuck booting", targetIssue: "ISS-007" },
      { label: "🔥 Laptop is very hot, loud fan noise, or battery dies fast", nextNode: "power_type" },
      { label: "🔊 No Sound, Microphone, USB, Keyboard, or Printer issue", nextNode: "periph_type" },
      { label: "🛡️ Pop-up Virus alerts, Browser hijacked, or Windows Update error", nextNode: "soft_type" }
    ]
  },
  freeze_type: {
    question: "How does the freezing or slowness happen?",
    options: [
      { label: "The entire laptop or an app freezes suddenly and stops responding", targetIssue: "ISS-002" },
      { label: "The computer works, but it is very slow and Task Manager shows 100% Disk/CPU", targetIssue: "ISS-004" }
    ]
  },
  power_type: {
    question: "Is it a heat/fan issue or a battery charging/drain issue?",
    options: [
      { label: "🔥 Laptop is overheating, fan is loud, or it shuts down from heat", targetIssue: "ISS-006" },
      { label: "🔋 Battery drains super fast or says 'Plugged in, not charging'", targetIssue: "ISS-010" }
    ]
  },
  periph_type: {
    question: "Which hardware accessory or output is having trouble?",
    options: [
      { label: "🔊 Speakers, Headphones, or Microphone has no sound", targetIssue: "ISS-008" },
      { label: "🖱️ USB drive, Keyboard, Mouse, Touchpad, or Printer not working", targetIssue: "ISS-011" },
      { label: "🔗 Bluetooth device will not connect or keeps disconnecting", targetIssue: "ISS-013" },
      { label: "📷 Webcam or Camera is not working", targetIssue: "ISS-014" }
    ]
  },
  soft_type: {
    question: "What software issue are you seeing?",
    options: [
      { label: "🛡️ Suspicious pop-up ads, fake virus alerts, or malware infection", targetIssue: "ISS-009" },
      { label: "🔄 Windows Update is stuck or failing with an error code", targetIssue: "ISS-012" }
    ]
  }
};
