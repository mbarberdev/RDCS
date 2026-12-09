// Public copy for the RDCS landing page, kept apart from layout so wording can
// be reviewed on its own.
//
// Content rules for editors:
// - The project's stage is explained in `progress`. Elsewhere, write plainly,
//   but don't state an untested capability as demonstrated fact.
// - Numbers should come from the latest phase report, and dataset results
//   should be labeled as dataset results until they are measured on our own
//   hardware.
// - No contact details, Drive links, or budgets. Photos only in progress
//   updates, from team tests and reports.

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type TextPart = string | { href: string; label: string };

export type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: TextPart[] }
  | { kind: "figure"; image: ImageAsset; size?: "narrow" | "wide" }
  | { kind: "figures"; images: ImageAsset[] }
  | {
      kind: "table";
      caption: string;
      columns: string[];
      rows: string[][];
      note?: string;
    };

export const intro = {
  acronym: "RDCS",
  name: "Rapid Drone Capture System",
  summary:
    "RDCS is a portable, ground-based system that tracks a small drone with a camera and computer vision, turns a launcher to face it, and deploys a tethered net to catch it.",
  affiliation:
    "We are six engineering students at Stevens Institute of Technology building a prototype as our 2026–2027 senior design project, sponsored by General Dynamics Mission Systems.",
  problem:
    "Small drones are cheap, quick to change direction, and can show up with little warning. Following one by eye is hard, and capture methods that depend on an operator’s reaction time and aim leave little room for error. We want sensors to do the tracking and pointing instead.",
};

export const howItWorks = {
  id: "how-it-works",
  title: "How it works",
  steps: [
    {
      title: "Find the drone",
      body: "An optical camera and a mmWave radar feed an NVIDIA Jetson Orin Nano Super, which runs a YOLO model we trained to detect drones and follows the target from frame to frame. Training results so far are in the Progress section.",
    },
    {
      title: "Turn toward it",
      body: "Two stepper motors with 5:1 gearboxes drive a pan-and-tilt head that sits on a compact base holding the electronics. Turning from a fixed position lets the launcher face a drone anywhere across a 180° arc, where a barrier would have to be moved across the area to cover the same ground. The prototype parts are printed in PLA, and the final parts will be nylon reinforced with carbon fiber.",
    },
    {
      title: "Deploy the net",
      body: "A commercial CO₂ net launcher, fired by a solenoid, sends a 3 × 3 m net toward the drone. The net stays tethered so that it remains connected to the system along with whatever it catches. Net heads and CO₂ cartridges swap out quickly between shots.",
    },
    {
      title: "Recover and reset",
      body: "We recover the net by hand and reset the system for the next run.",
    },
  ],
  safetyTitle: "Running it safely",
  safety:
    "Safety comes before performance. Operators stay outside the test area and work from a remote station with live video. The fire command passes through a hardware safety relay that also needs an arming key and a safety pin, so the launcher can’t fire on a software command alone. Testing is limited to our own lightweight test drone in a controlled area.",
  stretch:
    "If time allows, we’d also like RDCS to run without step-by-step operator input and to tell drones from birds. Both are stretch goals.",
  image: {
    src: "/progress/phase3/cad-assembly.png",
    width: 533,
    height: 660,
    alt: "CAD render of the RDCS assembly: a cylindrical base with fold-out sensor brackets on each side and a pan-and-tilt head on top holding a tube-shaped net launcher.",
    caption: "CAD model of the full assembly from our Phase 3 design.",
  } satisfies ImageAsset,
};

// Only documented disciplines, experience, and project contributions. No
// photos, titles, contact details, or social links.
export const team = {
  id: "team",
  title: "Team",
  members: [
    {
      name: "Max Barber",
      discipline: "Software Engineering",
      bio: "Software architecture, the YOLO detection model, control logic, and this website. Background in AI/ML systems, IT, and full-stack development.",
    },
    {
      name: "Joseph “Joey” Morsillo",
      discipline: "Electrical Engineering",
      bio: "Electrical architecture and power analysis. Background in embedded and control systems, with an internship at Thorlabs.",
    },
    {
      name: "Noah Golan",
      discipline: "Mechanical Engineering",
      bio: "Motor calculations, motor mounts, and the pan-and-tilt design. Design and analysis experience as a General Dynamics Mission Systems intern.",
    },
    {
      name: "Rene Bieluch",
      discipline: "Mechanical Engineering",
      bio: "The base, support structure, and preliminary structural analysis. Design and finite element analysis experience in R&D at Getinge.",
    },
    {
      name: "Ansh Razdan",
      discipline: "Mechanical Engineering",
      bio: "Launcher CAD and mechanical analysis. Simulation and navigation experience at Kearfott.",
    },
    {
      name: "Jeylan Jubran",
      discipline: "Industrial & Systems Engineering",
      bio: "Reports, presentations, and project communication. Background in maintenance and continuous improvement consulting.",
    },
  ],
  advisor: "Our faculty advisor is Professor Kishore Pochiraju.",
};

const firstVisionTest = {
  date: "November 5, 2026",
  title: "First vision test",
  body: [
    "We took the camera to the drone lab for an initial YOLO detection test, using only the visual camera. It went well: the model picked up the drone in under a second and tracked it with moderate confidence.",
    "This was a pretrained YOLO11 drone-detection model, run on a laptop with little training on our part. Since a lightly trained model already performed this well, we expect a better-trained model running on the Jetson to do considerably better, well within our 5-second window for confirming a detection.",
  ],
  images: [
    {
      src: "/progress/yolo-flight.jpg",
      width: 1300,
      height: 730,
      alt: "Camera view of the netted drone lab with a blue box labeled drone 0.61 around a small drone in flight near the floor, and two lower-confidence boxes elsewhere in the frame.",
      caption: "Tracking the drone in flight. The two lower-scoring boxes are false detections.",
    },
    {
      src: "/progress/yolo-handheld.jpg",
      width: 1200,
      height: 900,
      alt: "A team member holds a drone up in front of a whiteboard while the model draws a box around it labeled drone 0.66.",
      caption: "Detecting a hand-held drone.",
    },
  ] satisfies ImageAsset[],
};

const phase3: { date: string; title: string; blocks: Block[] } = {
  date: "December 8, 2026",
  title: "Phase 3: a trained detector and the alpha prototype",
  blocks: [
    {
      kind: "paragraph",
      text: [
        "Phase 3 ended with our report on December 8. It was the first phase where each subsystem existed as real hardware or trained software, although nothing is connected together yet. The Jetson and camera are still on order, so the detection work happened in software on public datasets while the mechanical side printed the pan/tilt head and tested the net launcher on its own.",
      ],
    },

    { kind: "heading", text: "Training our own detector" },
    {
      kind: "paragraph",
      text: [
        "The November test used a downloaded model with almost no training on our part. For Phase 3, Max trained a YOLO26 model of our own with about 20 million parameters. Training used roughly 8,000 images from the Seraphim Drone Dataset and the Master Reservoir dataset, added in two rounds of 4,000.",
      ],
    },
    {
      kind: "paragraph",
      text: [
        "Training ran in two stages. Stage 1 used 640 px input images. Stage 2 doubled that to 1280 px to see whether the extra resolution would help with drones that are far away. Over Stage 1, mAP50 on the validation set rose from 0.862 after the first epoch to 0.932 at the end.",
      ],
    },
    {
      kind: "paragraph",
      text: [
        "Results are grouped by how large the drone appears in the image rather than by image size. A drone under 16 px across counts as tiny, 16 to 32 px is small, 32 to 96 px is medium, and anything bigger is large. The tiny group matters most for RDCS, because a drone far enough away to give the system time to react only covers a few pixels.",
      ],
    },
    {
      kind: "table",
      caption: "Test set results for the downloaded baseline and both trained stages.",
      columns: ["Model", "Input", "Recall", "Precision", "F1", "AP50", "AP50–95", "False alarms"],
      rows: [
        ["Downloaded baseline", "1280 px", "92.2%", "98.0%", "0.950", "0.952", "0.671", "1.7% (0 of 220)"],
        ["Stage 1 (carried forward)", "640 px", "95.3%", "99.0%", "0.971", "0.966", "0.686", "1.7% (3 of 220)"],
        ["Stage 2", "1280 px", "95.8%", "97.1%", "0.965", "0.965", "0.657", "6.8% (14 of 220)"],
      ],
      note: "AP50 counts a box as correct when it overlaps the labeled drone by at least 50%. AP50–95 averages over stricter overlaps up to 95%, so it also reflects how tight the boxes are. The look-alike count is how many of 220 drone-like objects were called a drone.",
    },
    {
      kind: "paragraph",
      text: [
        "Both trained stages found more drones than the baseline. Stage 1 had the best balance, with 95.3% recall and 99.0% precision. Stage 2 raised recall slightly to 95.8%, but its false alarm rate went from 1.7% to 6.8%, calling 14 of 220 look-alike objects a drone. A system that aims a net launcher at whatever it detects can’t afford that many false alarms, so Stage 1 is the model we are carrying forward.",
      ],
    },
    {
      kind: "figure",
      size: "wide",
      image: {
        src: "/progress/phase3/recall-by-size.png",
        width: 1600,
        height: 572,
        alt: "Dot chart of the share of drones found by size class for the baseline, Stage 1, and Stage 2. Tiny: 91.3%, 90.7%, 94.3%. Small: 89.9%, 93.5%, 94.5%. Medium: 89.3%, 95.2%, 96.2%. Large: 95.8%, 97.3%, 96.5%.",
        caption: "Share of drones found in each size class. Stage 1 beats the baseline everywhere except tiny drones.",
      },
    },
    {
      kind: "paragraph",
      text: [
        "Tiny drones are the weak spot. Stage 1 found 90.7% of them, slightly below the baseline’s 91.3%, while Stage 2 found 94.3%. Part of the reason is the data itself: only 7.2% of labeled drones in the Seraphim set are tiny. Footage from our own camera at long range should help close that gap without taking on Stage 2’s false alarms.",
      ],
    },
    {
      kind: "figures",
      images: [
        {
          src: "/progress/phase3/dataset-samples.jpg",
          width: 1600,
          height: 1167,
          alt: "Grid of twelve training images with green boxes around drones, ranging from a few pixels against the sky to close-up shots filling most of the frame.",
          caption: "Training samples covering every size class, from tiny to large.",
        },
        {
          src: "/progress/phase3/dataset-stats.jpg",
          width: 1400,
          height: 1140,
          alt: "Four dataset charts: objects per image (97.5% contain one drone), distribution of multi-object images, a treemap of box sizes (large 44.5%, medium 31.7%, small 16.7%, tiny 7.2%), and a heat map showing drone centers clustered near the middle of the frame.",
          caption: "Seraphim dataset statistics. Most images hold a single drone, and tiny drones are the smallest group.",
        },
      ],
    },
    {
      kind: "paragraph",
      text: [
        "The model also has classes for birds, airplanes and helicopters. On the validation set it labeled 97% of drones and 91% of birds correctly, with a mean AP50 of 0.932 across all classes. Telling drones from birds is one of our stretch goals, and this gives us a starting point for it.",
      ],
    },
    {
      kind: "figures",
      images: [
        {
          src: "/progress/phase3/pr-curve.png",
          width: 998,
          height: 652,
          alt: "Precision-recall curves for each class. AP50 values: drone 0.955, bird 0.917, airplane 0.957, helicopter 0.900, all classes 0.932.",
          caption: "Precision against recall for each class.",
        },
        {
          src: "/progress/phase3/confusion-matrix.png",
          width: 860,
          height: 740,
          alt: "Normalized confusion matrix. Correct predictions on the diagonal: drone 0.97, bird 0.91, airplane 0.96, helicopter 0.94.",
          caption: "Normalized confusion matrix. The diagonal is the share of each class labeled correctly.",
        },
      ],
    },
    {
      kind: "paragraph",
      text: [
        "The trained model takes up about 40 MB and should use 2 to 6 GB of memory on the Jetson, which leaves room for the rest of the software. The training code and scripts are in the ",
        { href: "https://github.com/mbarberdev/drone-yolo", label: "drone-yolo repository" },
        ".",
      ],
    },

    { kind: "heading", text: "Where detection fits in the system" },
    {
      kind: "paragraph",
      text: [
        "On the finished system, the camera and radar feed the Jetson, which runs detection, tracks the drone and predicts where to aim. It then sends step and direction commands to the two motor drivers. Firing is a separate path. The fire command reaches the launcher’s solenoid only through a safety relay that also needs the arming key and safety pin, and the remote E-stop opens that relay, so software alone can’t fire the net.",
      ],
    },
    {
      kind: "figure",
      size: "wide",
      image: {
        src: "/progress/phase3/architecture.png",
        width: 1600,
        height: 1077,
        alt: "System architecture diagram. The mmWave radar and optical camera feed the Jetson Orin Nano Super, which drives two closed-loop stepper drivers for pitch and yaw. The operator station sends arm and fire commands over a radio link. The fire path runs through a mechanical arming key, a safety relay, and a push-pull solenoid to the net gun. A 7S LiPo battery powers the drivers directly and 5 V regulators power the rest.",
        caption: "System architecture. Red lines carry power, blue lines carry data and commands, black lines are mechanical or interlock connections, and purple lines are motor phases.",
      },
    },
    {
      kind: "paragraph",
      text: [
        "The control loop runs once per camera frame. With no drone in view, the head keeps scanning. When the model reports a drone above a confidence threshold, the software takes the highest-confidence detection, estimates its bearing and range, and updates a motion prediction. The head aims at where the drone will be once the head has turned and the net has flown, rather than where it is in the current frame. Once the drone is within 3.5 m and the head is on target, the operator gets a target-locked alert with live video and makes the call to fire. An E-stop or a lost radio link puts everything back in the safe state.",
      ],
    },
    {
      kind: "figure",
      size: "narrow",
      image: {
        src: "/progress/phase3/control-flow.png",
        width: 1100,
        height: 1569,
        alt: "Control-logic flowchart. Power on in the safe state, read a frame, run YOLO, search if no drone is found, otherwise select the target and command the pan/tilt. When range is under 3.5 m and on target, enter the ready state and wait for the fire command, then check the key, pin and E-stop before energizing the solenoid. After firing, hold position until reset.",
        caption: "Control logic for detection, tracking, arming and firing.",
      },
    },
    {
      kind: "table",
      caption: "Reaction-time budget from first detection to the net reaching the drone.",
      columns: ["Step", "Budget"],
      rows: [
        ["Detect and classify (a few frames)", "about 0.3 s"],
        ["Turn the head to the aim point", "under 1.0 s"],
        ["Net flight to 3.5 m at the rated 15 m/s", "about 0.25 s"],
        ["Total with margin", "about 2 s"],
      ],
    },
    {
      kind: "paragraph",
      text: [
        "That budget is why the detector has to see the drone at 6 m or more for a drone moving at 1 m/s, and at 15 m or more for the 5 m/s stretch goal.",
      ],
    },

    { kind: "heading", text: "What hasn’t been measured yet" },
    {
      kind: "paragraph",
      text: [
        "Every number above comes from public datasets. Nothing has been measured with our own camera yet, and detection range is the result that matters most. Test T2 will fly the test drone toward the camera from 20 m over 20 passes and record where detection starts. To pass, the model has to detect the drone at 6 m or more on at least 90% of passes.",
      ],
    },
    {
      kind: "paragraph",
      text: [
        "Before T2, we plan to film the test drone at 1 to 5 m/s with the real camera, run that footage through our tracking script, and label every miss and false alarm. Adding those frames to training should help more than extra epochs on public data.",
      ],
    },

    { kind: "heading", text: "Hardware" },
    {
      kind: "paragraph",
      text: [
        "Noah’s pan/tilt head was printed in PLA and assembled with purchased bearings. Each axis uses a NEMA 17 stepper with a 5:1 planetary gearbox, sized for 11 oz·in of torque on the pitch axis and 16 oz·in on yaw. For the first tests the motors ran from an Arduino Uno and closed-loop drivers on a 24 V bench supply, and both axes completed full 180° sweeps.",
      ],
    },
    {
      kind: "paragraph",
      text: [
        "The toothed timing belts still haven’t arrived, so the pitch axis ran on a belt cut from electrical tape. It slips too much to measure overshoot or settling time, so those measurements wait for the real belt and a laser pointer aimed at a marked grid. In one run the launcher cradle struck the cross beam because of a range error in the test code. The beta build will get software angle limits and a padded mechanical stop.",
      ],
    },
    {
      kind: "figures",
      images: [
        {
          src: "/progress/phase3/pan-tilt.jpg",
          width: 1050,
          height: 1400,
          alt: "The black 3D-printed pan/tilt head on a workbench, with the launcher cradle between two side supports and a stepper motor mounted below.",
          caption: "The pan/tilt head during motor testing.",
        },
        {
          src: "/progress/phase3/net-gun-holster.jpg",
          width: 1050,
          height: 1400,
          alt: "A hand holds the net gun fitted with a printed mounting collar.",
          caption: "The net gun in its printed mounting collar.",
        },
      ],
    },
    {
      kind: "paragraph",
      text: [
        "Rene’s main housing holds the Jetson, motor drivers and battery, with brackets on each side for the camera and radar that fold down for transport. The pan/tilt head bolts to the top through heat-set inserts. The structural analysis of the yoke was redone after Phase 2 feedback, this time with the load built up from the launcher’s weight plus its calculated launch reaction. Even assuming the peak stress sits in printed PLA, the yoke keeps a safety factor of about 2.8 at twice that load.",
      ],
    },
    {
      kind: "figure",
      size: "wide",
      image: {
        src: "/progress/phase3/printed-assembly.jpg",
        width: 1400,
        height: 1050,
        alt: "The complete printed alpha prototype without the net gun: a black cylindrical housing with vent holes, sensor brackets on either side, and the pan/tilt head on top.",
        caption: "The printed alpha prototype with every subassembly in place except the net gun.",
      },
    },
    {
      kind: "paragraph",
      text: [
        "In November we replaced the custom pneumatic launcher with a commercial CO₂ net gun, the UltraNet 2.0 with a 3 × 3 m Dyneema net. Buying it removed the need to design and qualify our own pressure vessel. Over about eight hand-fired trials, the net flew roughly 30 ft (9.1 m) give or take 3 ft and opened every time, far past our 3.5 m requirement. Distance changed with how the net was packed, so a standard packing procedure is next. Ansh designed the collar that holds the launcher in the pan/tilt cradle.",
      ],
    },
    {
      kind: "paragraph",
      text: [
        "Joey’s power budget showed that a second battery pack wasn’t needed, since one 7S 4000 mAh pack covers a little over a day in the field, so it was dropped to save weight. The interlock circuit moves to the beta build because the key switch, solenoid and regulators are still on order, and a custom PCB is planned for next semester. Jeylan is revising the test safety procedure for the commercial launcher, and our advisor and Stevens Risk review it before any armed test.",
      ],
    },

    { kind: "heading", text: "Next" },
    {
      kind: "paragraph",
      text: [
        "The beta mount gets printed over winter break. In the spring the detector moves onto the Jetson with the real camera, the bench tests run through February, and detection is tied into pan/tilt control by mid-March. Armed capture trials at the off-campus site are planned for April, which leaves time for one redesign before the Expo.",
      ],
    },
  ],
};

export const progress = {
  id: "progress",
  title: "Progress",
  paragraphs: [
    "We finished our Phase 3 design review in December 2026. The detailed design is done, and we built and tested an alpha prototype of the subsystems with the most open questions, each on its own.",
    "The spring semester is for the beta build. Subsystems get integrated in February and March, followed by armed capture trials at an off-campus site. Nothing has been tested as an integrated system yet, so the results below describe individual subsystems rather than the full system.",
  ],
  goal: {
    date: "May 2027",
    label: "Our goal is to demonstrate the integrated prototype at the Stevens Innovation Expo.",
  },
  firstVisionTest,
  phase3,
};

export const navItems = [howItWorks, team, progress];

export const footer = {
  identification: "Rapid Drone Capture System, a Stevens Institute of Technology senior design project.",
  disclaimer: "This is not an official General Dynamics Mission Systems website.",
};
