import { Node, Edge } from '@xyflow/react';

export const initialNodes: Node[] = [
  {
    "id": "P_LUKE",
    "position": {
      "x": 200,
      "y": -170
    },
    "data": {
      "type": "PERSON",
      "name": "Luke Gourlay",
      "notes": "Male, ~29 at time of disappearance; fair skinned, ~180cm, slim build, brown hair, blue eyes; tattoos: Red Bull logos on both feet, dice 'Vegas casino' on right shoulder, black tattoo on right thigh"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": true,
    "dragging": false
  },
  {
    "id": "P_SUZANNE",
    "position": {
      "x": -930,
      "y": 320
    },
    "data": {
      "type": "PERSON",
      "name": "Suzanne Searle",
      "notes": "Mother of Luke; quoted in article; expressed frustration with police contact and privacy barriers"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P_MERLE",
    "position": {
      "x": -630,
      "y": 320
    },
    "data": {
      "type": "PERSON",
      "name": "Merle Searle",
      "notes": "Grandmother of Luke; quoted about attempts to contact police"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P_ROBERT_BURGIN",
    "position": {
      "x": 1490,
      "y": -160
    },
    "data": {
      "type": "PERSON",
      "name": "Robert Burgin",
      "notes": "Article author (ABC Sunshine Coast)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "ORG_ABC",
    "position": {
      "x": 1490,
      "y": -10
    },
    "data": {
      "type": "MEDIA",
      "name": "ABC News",
      "notes": "Publisher of article"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P_JOANNE_CAMERON",
    "position": {
      "x": -360,
      "y": -50
    },
    "data": {
      "type": "PERSON",
      "name": "Joanne Cameron",
      "notes": "Federal Police Commander (AFP) quoted about long-term missing persons)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "ORG_QPS",
    "position": {
      "x": -530,
      "y": -60
    },
    "data": {
      "type": "INVESTIGATION",
      "name": "Queensland Police Service (QPS)",
      "notes": "Searched areas; provided image supply per article"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "ORG_AFP",
    "position": {
      "x": -440,
      "y": -170
    },
    "data": {
      "type": "INVESTIGATION",
      "name": "AFP (Australian Federal Police)",
      "notes": "Joanne Cameron referenced as Federal Police Commander"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "LOC_STEVE_IRWIN_WAY",
    "position": {
      "x": 1610,
      "y": 400
    },
    "data": {
      "type": "LOCATION",
      "name": "Steve Irwin Way",
      "notes": "Road named in article; last-seen area"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "LOC_LANDSBOROUGH_PUB",
    "position": {
      "x": 1300,
      "y": 490
    },
    "data": {
      "type": "LOCATION",
      "name": "Landsborough Pub",
      "notes": "Luke visited earlier on 26 Dec 2023; withdrew $500 there (article says withdrew $500 earlier that day)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "LOC_BRUCE_HWY",
    "position": {
      "x": 1140,
      "y": 600
    },
    "data": {
      "type": "LOCATION",
      "name": "Bruce Highway (approx)",
      "notes": "Article: he walked towards the Bruce Highway after leaving pub"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "LOC_KENILWORTH",
    "position": {
      "x": 1300,
      "y": 600
    },
    "data": {
      "type": "LOCATION",
      "name": "Kenilworth (QLD)",
      "notes": "Luke spent weeks around Christmas 2023 near Kenilworth per family"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_VAN",
    "position": {
      "x": 130,
      "y": 340
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Work van",
      "notes": "Left near railway station with windows down, keys in ignition, numerous personal belongings inside (per article)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_FORD_HAT",
    "position": {
      "x": 230,
      "y": 340
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Ford hat",
      "notes": "New clothing item; family says it has not been recovered"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_ORANGE_SLIDES",
    "position": {
      "x": 330,
      "y": 340
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Distinctive orange Calvin Klein slides",
      "notes": "Purchased before disappearance; went missing between pub and last sighting; family noticed these were unusual"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_CASH_500",
    "position": {
      "x": 1420,
      "y": 490
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Cash $500",
      "notes": "Withdrawn earlier that day (article states he withdrew $500)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_TATTOO_FEET_REDBULL",
    "position": {
      "x": 130,
      "y": 440
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Red Bull logos tattoos (both feet)",
      "notes": "Distinctive identifiers"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_TATTOO_DICE_SHOULDER",
    "position": {
      "x": 230,
      "y": 440
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Dice 'Vegas casino' tattoo (right shoulder)",
      "notes": "Distinctive identifier"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "O_TATTOO_THIGH",
    "position": {
      "x": 330,
      "y": 440
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Black tattoo (right thigh)",
      "notes": "Distinctive identifier"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E_DISAPPEARANCE_DEC26",
    "position": {
      "x": 1770,
      "y": 510
    },
    "data": {
      "type": "EVENT",
      "name": "Disappearance - 26 Dec 2023",
      "notes": "Last seen ~4pm on 26 Dec 2023 near Steve Irwin Way, Glenview"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E_WITHDRAWAL_DEC26",
    "position": {
      "x": 1300,
      "y": 400
    },
    "data": {
      "type": "EVENT",
      "name": "Cash Withdrawal - 26 Dec 2023",
      "notes": "Withdrawn $500 earlier that day (family says)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E_LEFT_VAN_DEC26",
    "position": {
      "x": 1610,
      "y": 510
    },
    "data": {
      "type": "EVENT",
      "name": "Van left at railway station - 26 Dec 2023",
      "notes": "Van left with windows down, keys in ignition, belongings inside"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E_REPORTED_MISSING_JAN3",
    "position": {
      "x": 1900,
      "y": 510
    },
    "data": {
      "type": "EVENT",
      "name": "Reported missing - 3 Jan 2024",
      "notes": "Police said he was not reported missing until 3 Jan 2024"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "position": {
      "x": 1810,
      "y": 400
    },
    "data": {
      "type": "EVENT",
      "name": "Search operations (Dec 2023 - Aug 2024)",
      "notes": "Searches included military resources, SES volunteers, mounted unit, dive squad; most recent search reported Aug 2024"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "WIT_MOTORISTS",
    "position": {
      "x": 1710,
      "y": 120
    },
    "data": {
      "type": "PERSON",
      "name": "Motorists (witnesses)",
      "notes": "Motorists saw Luke walking barefoot and acting irrationally on 26 Dec 2023"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "MEDIA_FACE_PHOTO_APR2022",
    "position": {
      "x": 1490,
      "y": 120
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Facebook photo (Apr 2022)",
      "notes": "Photo Luke uploaded to Facebook in April 2022 - used in article (family supplied)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I1",
    "position": {
      "x": -10,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "fullywoke123",
      "info": "Last post mid 2023 | Followers: 79 | Following: 287",
      "url": "https://www.instagram.com/fullywoke123/"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I2",
    "position": {
      "x": 400,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "sleepwhenyourdead420",
      "info": "Active ~2017 | Followers: 0 | Following: 17 | userID: 6207562199 | Full Name: LUKE GOURLAY"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I3",
    "position": {
      "x": 500,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "lgswyd",
      "info": "Followers: 32 | Following: 74 | userID: 1138655180"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I4",
    "position": {
      "x": 170,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "swyd_redbull",
      "info": "Followers: 12 | Following: 44 | userID: 42108891407 | Full Name: Luke Gourlay",
      "url": "https://www.instagram.com/swyd_redbull/"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I5",
    "position": {
      "x": -100,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "gourlayluke",
      "info": "Older account | Followers: 36 | Following: 121 | userID: 3407508570"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I6",
    "position": {
      "x": 720,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "redbull_dclukey",
      "info": "Last post ~2020 | Followers: 46 | Following: 267 | userID: 7038171266",
      "url": "https://www.instagram.com/redbull_dclukey/"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I7",
    "position": {
      "x": 80,
      "y": 30
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "swydaffa"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "F1",
    "position": {
      "x": 270,
      "y": 30
    },
    "data": {
      "type": "FACEBOOK",
      "name": "luke.gourlay.148",
      "info": "fbid: 100023616365977 | Same background as Instagram",
      "url": "https://www.facebook.com/luke.gourlay.148"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "F2",
    "position": {
      "x": 610,
      "y": 30
    },
    "data": {
      "type": "FACEBOOK",
      "name": "luke.gourlay.35",
      "info": "fbid: 100054449086853",
      "url": "https://www.facebook.com/luke.gourlay.35"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P2",
    "position": {
      "x": -1110,
      "y": 320
    },
    "data": {
      "type": "PERSON",
      "name": "Suzanne Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "F3",
    "position": {
      "x": -1110,
      "y": 470
    },
    "data": {
      "type": "FACEBOOK",
      "name": "Suzanne Searle (fbid: 100078108954199)",
      "url": "https://www.facebook.com/groups/963960794548029/user/100078108954199/"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P3",
    "position": {
      "x": -770,
      "y": 320
    },
    "data": {
      "type": "PERSON",
      "name": "Lara Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "I8",
    "position": {
      "x": -770,
      "y": 460
    },
    "data": {
      "type": "INSTAGRAM",
      "name": "lara.jaynne",
      "url": "https://www.instagram.com/lara.jaynne/"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P4",
    "position": {
      "x": -280,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Beau Mikkelsen"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "F4",
    "position": {
      "x": -280,
      "y": 760
    },
    "data": {
      "type": "FACEBOOK",
      "name": "beau.mikkelsen.5",
      "info": "fbid: 100006208353923 | Cover photo (2020) included Luke",
      "url": "https://www.facebook.com/beau.mikkelsen.5/friends"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "E1",
    "position": {
      "x": -280,
      "y": 910
    },
    "data": {
      "type": "EVIDENCE",
      "name": "Facebook photo showing Luke (2020)",
      "url": "https://www.facebook.com/photo?fbid=2525528740997380&set=a.1375646582652274"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P5",
    "position": {
      "x": -1360,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Tyrone Shoelace"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P6",
    "position": {
      "x": -1260,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Mia Brown"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P7",
    "position": {
      "x": -1160,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Leah King"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P8",
    "position": {
      "x": -1060,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Vanessa King"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P9",
    "position": {
      "x": -960,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Beau Mikkelsen"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P10",
    "position": {
      "x": -860,
      "y": 610
    },
    "data": {
      "type": "PERSON",
      "name": "Dennis Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P11",
    "position": {
      "x": -1360,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Maddison Cusworth"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P12",
    "position": {
      "x": -1260,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Kara Savage"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P13",
    "position": {
      "x": -1160,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Kai Langan"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P14",
    "position": {
      "x": -1060,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Meekaa Shai"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P15",
    "position": {
      "x": -960,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Carol Hurle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P16",
    "position": {
      "x": -860,
      "y": 710
    },
    "data": {
      "type": "PERSON",
      "name": "Robert Burgin"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P17",
    "position": {
      "x": -1360,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Paul Van Laere"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P18",
    "position": {
      "x": -1260,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Amber Russell"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P19",
    "position": {
      "x": -1160,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Loren Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P20",
    "position": {
      "x": -1060,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Sharna Jung"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P21",
    "position": {
      "x": -960,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Danielle Mcdonald-Todd"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P22",
    "position": {
      "x": -860,
      "y": 810
    },
    "data": {
      "type": "PERSON",
      "name": "Bree Tucker"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P23",
    "position": {
      "x": -1360,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "Indianna Brown"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P24",
    "position": {
      "x": -1260,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "John Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P25",
    "position": {
      "x": -1160,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "Martin Jay"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P26",
    "position": {
      "x": -1060,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "Lily King"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P27",
    "position": {
      "x": -960,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "Sachi Mcglashan"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P28",
    "position": {
      "x": -860,
      "y": 910
    },
    "data": {
      "type": "PERSON",
      "name": "Janine Mikkelsen"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P29",
    "position": {
      "x": -1360,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Jasmine Broadhurst"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P30",
    "position": {
      "x": -1260,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Merle Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P31",
    "position": {
      "x": -1160,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Lachlan Mcdonald"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P32",
    "position": {
      "x": -1060,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Lara Searle"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P33",
    "position": {
      "x": -960,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Tahlia Louisë"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P34",
    "position": {
      "x": -860,
      "y": 1010
    },
    "data": {
      "type": "PERSON",
      "name": "Kathy Stewart"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "P35",
    "position": {
      "x": -1360,
      "y": 1110
    },
    "data": {
      "type": "PERSON",
      "name": "Kyra Lindsay"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    
    "selected": false,
    "dragging": false
  },
  {
    "id": "dca92a9c-b69c-419c-9758-41b95d209ebd",
    "type": "ResizableNodeSelected",
    "position": {
      "x": -500,
      "y": -350
    },
    "data": {
      "label": "The Disappearance of Luke Gourlay",
      "style": {
        "background": "rgba(245,0,0,0.2)",
        "fontSize": "80"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": 200,
      "width": 200,
      "cursor": "move"
    },
    "measured": {
      "width": 1370,
      "height": 120
    },
    "selected": false,
    "dragging": false,
    "width": 1370,
    "height": 120,
    "resizing": false
  },
  {
    "id": "aa24a928-d459-402b-a9bc-eefcb60a2eb7",
    "type": "ResizableNodeSelected",
    "position": {
      "x": -130,
      "y": 130
    },
    "data": {
      "label": "Primary Selectors",
      "style": {
        "background": "rgba(2,42,242,0.2)",
        "fontSize": "40"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": 200,
      "width": 200,
      "cursor": "move"
    },
    "measured": {
      "width": 930,
      "height": 50
    },
    "selected": false,
    "dragging": false,
    "width": 930,
    "height": 50,
    "resizing": false
  },
  {
    "id": "973e22f1-371c-4d72-a938-7bd8eee3ab64",
    "type": "ResizableNodeSelected",
    "position": {
      "x": -1110,
      "y": 220
    },
    "data": {
      "label": "Family",
      "style": {
        "background": "rgba(102,249,83,0.2)",
        "fontSize": "64"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": 200,
      "width": 200,
      "cursor": "move"
    },
    "measured": {
      "width": 530,
      "height": 70
    },
    "selected": false,
    "dragging": false,
    "width": 530,
    "height": 70,
    "resizing": false
  },
  {
    "id": "5c843f21-9ede-4176-aa3c-77383aa6546c",
    "type": "ResizableNodeSelected",
    "position": {
      "x": 1120,
      "y": 330
    },
    "data": {
      "label": "Timeline",
      "style": {
        "background": "rgba(234,7,237,0.2)",
        "fontSize": "50"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": 200,
      "width": 200,
      "cursor": "move"
    },
    "measured": {
      "width": 860,
      "height": 60
    },
    "selected": false,
    "dragging": false,
    "width": 860,
    "height": 60,
    "resizing": false
  },
  {
    "id": "1bab1a5c-6437-403d-829d-50f2c43a82cf",
    "type": "ResizableNodeSelected",
    "position": {
      "x": 990,
      "y": 730
    },
    "data": {
      "label": "2023-12-26 (Boxing Day)\n\n~4:00 PM: Luke Gourlay, 29, last seen near Steve Irwin Way, Glenview, close to Ewen Maddock Dam.\n\nEarlier the day: Visited Landsborough Pub, withdrew $500 cash.\n\nLeft work van near the railway station with windows down, keys in ignition, and personal belongings inside.\n\nWas wearing orange Calvin Klein slides (new clothing item) and a Ford hat.\n\nObserved walking barefoot, behaving irrationally. Slides and hat never recovered.\n\n2023-12-26 to 2024-01-03\n\nFamily unsure of Luke’s whereabouts; he not reported missing immediately.\n\n2024-01-03\n\nLuke officially reported missing to police.\n\n2024-08\n\nPolice conducted latest search of area near Steve Irwin Way, Mooloolah Connection Road, and Old Caloundra Road.\n\nSearch involved Military resources, State Emergency Service volunteers, mounted unit, and dive squad.\n\nLast known locations: Landsborough Pub, Glenview (Steve Irwin Way)\n\nVehicle: Work van, left near railway station",
      "style": {
        "background": "rgba(251,4,4,0.2)",
        "fontSize": "16"
      }
    },
    "dragHandle": '.drag-handle__custom',
    "style": {
      "zIndex": -1000,
      "height": 200,
      "width": 200,
      "cursor": "move"
    },
    "measured": {
      "width": 1020,
      "height": 540
    },
    "selected": false,
    "width": 1020,
    "height": 540,
    "resizing": false
  }
];

export const initialEdges: Edge[] = [
  {
    "id": "e_SUZANNE_MOTHER_LUKE",
    "source": "P_SUZANNE",
    "target": "P_LUKE",
    "label": "MOTHER_OF",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_MERLE_GRANDMA_LUKE",
    "source": "P_MERLE",
    "target": "P_LUKE",
    "label": "GRANDMOTHER_OF",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_ROBERT_WRITES",
    "source": "P_ROBERT_BURGIN",
    "target": "ORG_ABC",
    "label": "REPORTS_FOR",
    "animated": false
  },
  {
    "id": "e_ABC_PUBLISHED",
    "source": "ORG_ABC",
    "target": "MEDIA_FACE_PHOTO_APR2022",
    "label": "PUBLISHED_IMAGE",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_ABC_REPORTS_LUKE",
    "source": "ORG_ABC",
    "target": "P_LUKE",
    "label": "REPORTED_ON",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_LAST_SEEN_STEVEIRWINWAY",
    "source": "P_LUKE",
    "target": "LOC_STEVE_IRWIN_WAY",
    "label": "LAST_SEEN_ON",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_VAN_LEFT_RAILWAY",
    "source": "O_VAN",
    "target": "P_LUKE",
    "label": "OWNED_BY / USED_BY",
    "animated": true
  },
  {
    "id": "e_VAN_LEFT_LOCATION",
    "source": "O_VAN",
    "target": "LOC_BRUCE_HWY",
    "label": "LEFT_CLOSE_TO (railway station / Bruce Hwy mentioned)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_VAN_LEFT_DESC",
    "source": "E_LEFT_VAN_DEC26",
    "target": "O_VAN",
    "label": "DESCRIBES",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_LUKE_WITHDREW",
    "source": "P_LUKE",
    "target": "E_WITHDRAWAL_DEC26",
    "label": "WITHDREW_CASH",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_WITHDRAWAL_AMOUNT",
    "source": "E_WITHDRAWAL_DEC26",
    "target": "O_CASH_500",
    "label": "AMOUNT",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_WITHDRAWAL_LOCATION",
    "source": "E_WITHDRAWAL_DEC26",
    "target": "LOC_LANDSBOROUGH_PUB",
    "label": "AT_LOCATION (article: visited Landsborough Pub earlier that day)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_ORANGE_SLIDES_MISSING",
    "source": "O_ORANGE_SLIDES",
    "target": "P_LUKE",
    "label": "WORN_BY / PURCHASED_BY",
    "animated": true
  },
  {
    "id": "e_ORANGE_SLIDES_LOST_BETWEEN",
    "source": "O_ORANGE_SLIDES",
    "target": "LOC_LANDSBOROUGH_PUB",
    "label": "LAST_SEEN_BETWEEN (lost between pub and last sighting)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_FORD_HAT_MISSING",
    "source": "O_FORD_HAT",
    "target": "P_LUKE",
    "label": "WORN_BY / PURCHASED_BY",
    "animated": true
  },
  {
    "id": "e_ITEMS_LEFT_IN_VAN",
    "source": "O_VAN",
    "target": "O_FORD_HAT",
    "label": "CONTAINED_ITEM",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_ITEMS_LEFT_IN_VAN2",
    "source": "O_VAN",
    "target": "O_ORANGE_SLIDES",
    "label": "MAY_HAVE_BEEN_CONTAINED (article says belongings inside)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_MOTORISTS_SAW",
    "source": "WIT_MOTORISTS",
    "target": "P_LUKE",
    "label": "SAW_WALKING_BAREFOOT_ACTING_IRRATIONALLY",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_REPORTED_TO_POLICE",
    "source": "P_SUZANNE",
    "target": "ORG_QPS",
    "label": "REPORTED_TO (family complained police wouldn't answer calls/messages)",
    "animated": false
  },
  {
    "id": "e_POLICE_SAYS_REPORTED_DATE",
    "source": "ORG_QPS",
    "target": "E_REPORTED_MISSING_JAN3",
    "label": "CONFIRMS_REPORTED_ON (3 Jan 2024)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_SEARCH_AREAS",
    "source": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "target": "LOC_STEVE_IRWIN_WAY",
    "label": "SEARCHED_AREA",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_SEARCH_AREAS2",
    "source": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "target": "LOC_MOOLoolah_CONNECTION",
    "label": "INFERRED_SEARCH_AREA",
    "animated": false
  },
  {
    "id": "e_JOANNE_CAMERON_QUOTES",
    "source": "P_JOANNE_CAMERON",
    "target": "ORG_AFP",
    "label": "QUOTED_AS (Long-term missing persons stat)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_ARTICLE_POSTED",
    "source": "ORG_ABC",
    "target": "E_DISAPPEARANCE_DEC26",
    "label": "ARTICLE_POSTED_ON (16 Jan 2025)",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_ROBERT_BYLINE",
    "source": "P_ROBERT_BURGIN",
    "target": "ORG_ABC",
    "label": "AUTHOR_OF",
    "animated": false
  },
  {
    "id": "e_TATTOO_FEET_IDENT",
    "source": "O_TATTOO_FEET_REDBULL",
    "target": "P_LUKE",
    "label": "TATTOO_ON",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_TATTOO_DICE_IDENT",
    "source": "O_TATTOO_DICE_SHOULDER",
    "target": "P_LUKE",
    "label": "TATTOO_ON",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_TATTOO_THIGH_IDENT",
    "source": "O_TATTOO_THIGH",
    "target": "P_LUKE",
    "label": "TATTOO_ON",
    "animated": true,
    "selected": false
  },
  {
    "id": "e_MERLE_TRIED_CONTACT",
    "source": "P_MERLE",
    "target": "ORG_QPS",
    "label": "TRIED_CONTACT (emails and calls - unsuccessful)",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_LUKE_KENILWORTH_TO_LANDSBOROUGH",
    "source": "LOC_KENILWORTH",
    "target": "LOC_LANDSBOROUGH_PUB",
    "label": "INFERRED_TRAVEL_FROM_TO (spent weeks near Kenilworth then visited Landsborough ~60km away)",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_LUKE_VISITED_LANDSBOROUGH",
    "source": "P_LUKE",
    "target": "LOC_LANDSBOROUGH_PUB",
    "label": "INFERRED_VISITED (family states he visited earlier that day)",
    "animated": true,
    "selected": false
  },
  {
    "id": "inf_LUKE_WALKED_TOWARDS_BRUCEHWY",
    "source": "P_LUKE",
    "target": "LOC_BRUCE_HWY",
    "label": "INFERRED_WALK_TOWARDS (article: walked towards the Bruce Highway after withdrawal)",
    "animated": true,
    "selected": false
  },
  {
    "id": "inf_ORANGE_SLIDES_LOST_ALONG_ROUTE",
    "source": "O_ORANGE_SLIDES",
    "target": "LOC_BRUCE_HWY",
    "label": "INFERRED_LOST_ALONG_ROUTE",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_FORDHAT_LOST_ALONG_ROUTE",
    "source": "O_FORD_HAT",
    "target": "LOC_BRUCE_HWY",
    "label": "INFERRED_LOST_ALONG_ROUTE",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_LUKE_LIVING_VAN",
    "source": "P_LUKE",
    "target": "O_VAN",
    "label": "INFERRED_LIVING_OUT_OF (family said he appeared to be living out of his work van)",
    "animated": true,
    "selected": false
  },
  {
    "id": "inf_QPS_CONTACT_FAMILY",
    "source": "ORG_QPS",
    "target": "P_SUZANNE",
    "label": "INFERRED_MAINTAINED_CONTACT (QPS claims regular contact; family disputes responsiveness)",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_CASE_STATE_FED",
    "source": "ORG_QPS",
    "target": "ORG_AFP",
    "label": "INFERRED_RELEVANT_TO_BOTH",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_CLOTHING_DESC",
    "source": "P_LUKE",
    "target": "O_ORANGE_SLIDES",
    "label": "INFERRED_WAS_WEARING (slides noted as purchased & missing)",
    "animated": true,
    "selected": false
  },
  {
    "id": "inf_CLOTHING_DESC_2",
    "source": "P_LUKE",
    "target": "O_FORD_HAT",
    "label": "INFERRED_WAS_WEARING",
    "animated": true,
    "selected": false
  },
  {
    "id": "inf_TIMELINE_WITHDRAWAL_TO_VAN",
    "source": "E_WITHDRAWAL_DEC26",
    "target": "E_LEFT_VAN_DEC26",
    "label": "INFERRED_SEQUENCE (withdrawal → pub → van left → last seen)",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_TIMELINE_VAN_TO_LASTSEEN",
    "source": "E_LEFT_VAN_DEC26",
    "target": "E_DISAPPEARANCE_DEC26",
    "label": "INFERRED_SEQUENCE",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_SEARCHED_AREA_MOOLOOLAH",
    "source": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "target": "LOC_MOOLoolAH_CONNECTION",
    "label": "INFERRED_SEARCHED_AREA",
    "animated": false,
    "selected": false
  },
  {
    "id": "inf_SEARCHED_AREA_OLD_CALOUNDRA",
    "source": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "target": "LOC_OLD_CALOUNDRA_RD",
    "label": "INFERRED_SEARCHED_AREA",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_AUTHOR_TO_ARTICLE",
    "source": "P_ROBERT_BURGIN",
    "target": "ORG_ABC",
    "label": "BYLINE",
    "animated": false,
    "selected": false
  },
  {
    "id": "e_FAMILY_SUPPLIED_PHOTO",
    "source": "MEDIA_FACE_PHOTO_APR2022",
    "target": "P_LUKE",
    "label": "PHOTO_OF",
    "animated": true,
    "selected": false
  },
  {
    "id": "create_LOC_MOOL",
    "source": "E_SEARCH_OPERATIONS_DEC2023_JAN2024",
    "target": "LOC_MOOLoolah_CONNECTION",
    "label": "INFERRED_SEARCH_AREA_REF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eP1I1",
    "source": "P_LUKE",
    "target": "I1",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I2",
    "source": "P_LUKE",
    "target": "I2",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I3",
    "source": "P_LUKE",
    "target": "I3",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I4",
    "source": "P_LUKE",
    "target": "I4",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I5",
    "source": "P_LUKE",
    "target": "I5",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I6",
    "source": "P_LUKE",
    "target": "I6",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1I7",
    "source": "P_LUKE",
    "target": "I7",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1F1",
    "source": "P_LUKE",
    "target": "F1",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1F2",
    "source": "P_LUKE",
    "target": "F2",
    "label": "USES",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1P2",
    "source": "P_LUKE",
    "target": "P2",
    "label": "MOTHER",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP1P3",
    "source": "P_LUKE",
    "target": "P3",
    "label": "SISTER",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP2F3",
    "source": "P2",
    "target": "F3",
    "label": "USES",
    "animated": false,
    "selected": false
  },
  {
    "id": "eP3I8",
    "source": "P3",
    "target": "I8",
    "label": "USES",
    "animated": false,
    "selected": false
  },
  {
    "id": "eP1P4",
    "source": "P_LUKE",
    "target": "P4",
    "label": "CLOSE_FRIEND",
    "animated": true,
    "selected": false
  },
  {
    "id": "eP4F4",
    "source": "P4",
    "target": "F4",
    "label": "USES",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF4E1",
    "source": "F4",
    "target": "E1",
    "label": "CONTAINS_PHOTO_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eP2P4",
    "source": "P2",
    "target": "P4",
    "label": "FACEBOOK_FRIEND",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P5",
    "source": "F3",
    "target": "P5",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P6",
    "source": "F3",
    "target": "P6",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P7",
    "source": "F3",
    "target": "P7",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P8",
    "source": "F3",
    "target": "P8",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P9",
    "source": "F3",
    "target": "P9",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P10",
    "source": "F3",
    "target": "P10",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P11",
    "source": "F3",
    "target": "P11",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P12",
    "source": "F3",
    "target": "P12",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P13",
    "source": "F3",
    "target": "P13",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P14",
    "source": "F3",
    "target": "P14",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P15",
    "source": "F3",
    "target": "P15",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P16",
    "source": "F3",
    "target": "P16",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P17",
    "source": "F3",
    "target": "P17",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P18",
    "source": "F3",
    "target": "P18",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P19",
    "source": "F3",
    "target": "P19",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P20",
    "source": "F3",
    "target": "P20",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P21",
    "source": "F3",
    "target": "P21",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P22",
    "source": "F3",
    "target": "P22",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P23",
    "source": "F3",
    "target": "P23",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P24",
    "source": "F3",
    "target": "P24",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P25",
    "source": "F3",
    "target": "P25",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P26",
    "source": "F3",
    "target": "P26",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P27",
    "source": "F3",
    "target": "P27",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P28",
    "source": "F3",
    "target": "P28",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P29",
    "source": "F3",
    "target": "P29",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P30",
    "source": "F3",
    "target": "P30",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P31",
    "source": "F3",
    "target": "P31",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P32",
    "source": "F3",
    "target": "P32",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P33",
    "source": "F3",
    "target": "P33",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P34",
    "source": "F3",
    "target": "P34",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "id": "eF3P35",
    "source": "F3",
    "target": "P35",
    "label": "FRIEND_OF",
    "animated": false,
    "selected": false
  },
  {
    "label": "Linked to",
    "source": "P_LUKE",
    "target": "E_REPORTED_MISSING_JAN3",
    "type": "floating",
    "id": "xy-edge__P_LUKE-E_REPORTED_MISSING_JAN3",
    "animated": true,
    "selected": false
  },
  {
    "label": "Linked to",
    "source": "LOC_STEVE_IRWIN_WAY",
    "target": "E_REPORTED_MISSING_JAN3",
    "type": "floating",
    "id": "xy-edge__LOC_STEVE_IRWIN_WAY-E_REPORTED_MISSING_JAN3",
    "animated": false,
    "selected": false
  }
];