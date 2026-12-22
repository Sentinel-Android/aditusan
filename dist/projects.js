/* Edit project copy and destinations here. No build step is required. */
window.ADITUSAN_PROJECTS = Object.freeze({
  takacam: {
    title: "TakaCam",
    kicker: "PHONE CAMERA · ANDROID + WINDOWS",
    status: "In development",
    lede: "Your phone can sit where a laptop camera can’t.",
    description: "Point your phone at a sketch on your desk or a project on your workbench. TakaCam sends the picture to your PC so you can frame the shot from Windows.",
    notes: [
      "Connect over local Wi-Fi, Wi-Fi Direct or USB with ADB.",
      "Switch lenses and adjust focus from your phone or PC.",
      "Select the camera feed in your meeting or recording app."
    ],
    image: "apps/takacam-windows.webp",
    imageKind: "app",
    imageAlt: "TakaCam on Windows with connection options and camera controls",
    color: "#d6e7f8",
    links: [
      {
        "label": "Visit TakaCam",
        "href": "https://takacam.aditusan.dev/",
        "primary": true
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Sentinel-Android/TakaCam"
      }
    ],
    disclaimer: "Available lenses, resolutions and frame rates depend on your phone."
  },
  koibeam: {
    title: "KoiBeam",
    kicker: "SCREEN CASTING · ANDROID + WINDOWS",
    status: "Interface preview",
    lede: "What if you could take one window with you?",
    description: "KoiBeam is designed to let you open a PC session on your phone. The first preview lets you explore the interface and switch between light and dark themes.",
    notes: [
      "Casting will share one window or the whole desktop.",
      "Gaming will keep the game running on your PC and send controls back from your phone.",
      "File Access will let you browse folders you choose on the PC."
    ],
    image: "apps/koibeam-windows.webp",
    imageKind: "app",
    imageAlt: "KoiBeam appearance settings in the Windows interface preview",
    color: "#f4d9cf",
    links: [
      {
        "label": "Visit KoiBeam",
        "href": "https://koibeam.aditusan.dev/",
        "primary": true
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Sentinel-Android/KoiBeam"
      }
    ],
    disclaimer: "Casting, gameplay and file transfers are planned features. The current build previews the interface."
  },
  kujiraecho: {
    title: "KujiraEcho",
    kicker: "BLUETOOTH AUDIO · ANDROID + WINDOWS",
    status: "In development",
    lede: "Let your phone choose the music and your PC play it.",
    description: "KujiraEcho turns a compatible Windows PC into a Bluetooth speaker. For more than one listener, start a group in the app and choose which devices should play the audio.",
    notes: [
      "Pair from your phone’s Bluetooth settings for PC speaker mode.",
      "Host or join an audio group on Android or Windows.",
      "Switch between senders to change volume or control playback in a group."
    ],
    image: "apps/kujiraecho-windows.webp",
    imageKind: "app",
    imageAlt: "KujiraEcho Bluetooth speaker and device controls on Windows",
    color: "#c7e8e7",
    links: [
      {
        "label": "Visit KujiraEcho",
        "href": "https://kujiraecho.aditusan.dev/",
        "primary": true
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Sentinel-Android/KujiraEcho"
      }
    ],
    disclaimer: "Each receiver plays independently. Group playback can drift out of sync."
  },
  rakkodock: {
    title: "RakkoDock",
    kicker: "WEB & FTP SERVER · ANDROID + WINDOWS",
    status: "In development",
    lede: "Give a friend a place to drop their photos.",
    description: "RakkoDock hosts selected folders on your Android phone or Windows PC. You can let friends add photos to one folder while keeping your finished album read only.",
    notes: [
      "Give each folder its own permissions and protect the server with a username and password.",
      "Copy the web or FTP address and open it on another device.",
      "For remote browser access, configure a tunnel, port forwarding or WebRTC."
    ],
    image: "apps/rakkodock-windows.webp",
    imageKind: "app",
    imageAlt: "RakkoDock shared locations and server settings on Windows",
    color: "#e0d6fa",
    links: [
      {
        "label": "Visit RakkoDock",
        "href": "https://rakkodock.aditusan.dev/",
        "primary": true
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Sentinel-Android/RakkoDock"
      }
    ],
    disclaimer: "Remote access depends on your network and server configuration."
  },
  kumakeys: {
    title: "KumaKeys",
    kicker: "KEYBOARD & GAMEPAD · ANDROID + WINDOWS",
    status: "In development",
    lede: "Type a message, then switch to your gamepad.",
    description: "KumaKeys sends keyboard and gamepad input from Android or Windows. Pair from the Bluetooth settings of the device you want to control. It needs no companion app.",
    notes: [
      "Type, use shortcuts and send media keys.",
      "Arrange touch controls on Android or map PC keys to gamepad buttons and stick directions.",
      "Save profiles and test a layout before playing."
    ],
    image: "apps/kumakeys-windows.webp",
    imageKind: "app",
    imageAlt: "KumaKeys gamepad settings and connection options on Windows",
    color: "#fae6bf",
    links: [
      {
        "label": "Visit KumaKeys",
        "href": "https://kumakeys.aditusan.dev/",
        "primary": true
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Sentinel-Android/KumaKeys"
      }
    ],
    disclaimer: "Bluetooth input support depends on the sending hardware, receiving device and game."
  },
  multiplayer: {
    title: 'Multiplayer Game', kicker: 'PLAY · REAL-WORLD CONNECTIONS', status: 'In development',
    lede: 'Rivals in game. Friends in real life.',
    description: 'An in-person multiplayer project for people in the same organisation. The idea is simple: use a little competition to create a reason to meet, play, and get to know the people around you.',
    notes: ['One-on-one play is at the heart of the initial idea.', 'Local connectivity and account foundations are being developed.', 'The game content and the wider experience are still being explored.'],
    image: 'multiplayer.svg', color: '#274d50',
    links: [{ label: 'Explore the backend source', href: 'https://github.com/Sentinel-Android/multiplayer-backend', primary: true }],
    disclaimer: 'In development. This artwork represents the idea; it is not a screenshot of the game.'
  },
  cleanindia: {
    title: 'Clean India Go', kicker: 'CIVIC TECH · COMMUNITY', status: 'In development',
    lede: 'A little local action. A cleaner place for everyone.',
    description: 'A civic platform exploring how reporting local cleanliness issues can become more accessible, participatory, and rewarding. It brings the studio\'s curiosity into the places we share every day.',
    notes: ['Location and visual reporting are part of the project direction.', 'Gamification creates space for community participation.', 'Explore the application and backend work in the source repositories.'],
    image: 'cleanindia.svg', color: '#cbd0a7',
    links: [{ label: 'Explore the app source', href: 'https://github.com/Sentinel-Android/CleanIndiaGo', primary: true }, { label: 'Backend source', href: 'https://github.com/Sentinel-Android/Clean-India-Go-Backend' }],
    disclaimer: 'An actively developed project. The illustration is a concept rather than an application screenshot.'
  }
});
