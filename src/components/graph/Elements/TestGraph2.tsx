import { Node, Edge } from '@xyflow/react';

export const initialNodes = [
  {
    "id": "1101",
    "position": {
      "x": 1540,
      "y": -620
    },
    "data": {
      "type": "COMPANY",
      "name": "APT NIGHTFALL"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1102",
    "position": {
      "x": 1080,
      "y": -160
    },
    "data": {
      "type": "COMPANY",
      "name": "Blue Harbor Logistics Ltd (Cyprus)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1103",
    "position": {
      "x": 1430,
      "y": -160
    },
    "data": {
      "type": "COMPANY",
      "name": "Eastern Data Solutions (Singapore)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1104",
    "position": {
      "x": 2240,
      "y": -160
    },
    "data": {
      "type": "COMPANY",
      "name": "FinBridge Consulting (Belize Shell)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1105",
    "position": {
      "x": 1580,
      "y": -10
    },
    "data": {
      "type": "COMPANY",
      "name": "WestBank Capital (Czech Rep)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1106",
    "position": {
      "x": 1760,
      "y": -10
    },
    "data": {
      "type": "COMPANY",
      "name": "Greenbit OU (Estonia Exchange)"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1001",
    "position": {
      "x": 800,
      "y": -310
    },
    "data": {
      "type": "PERSON",
      "name": "Marcus Varga"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false
  },
  {
    "id": "1001a",
    "position": {
      "x": 780,
      "y": -160
    },
    "data": {
      "type": "EMAIL",
      "name": "marcus.v@nightfall[.]org"
    },
    "type": "selectorNode",
    "parent": "1001",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false
  },
  {
    "id": "1001b",
    "position": {
      "x": 930,
      "y": -160
    },
    "data": {
      "type": "PHONE",
      "name": "+1-202-555-0145"
    },
    "type": "selectorNode",
    "parent": "1001",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1002",
    "position": {
      "x": 1190,
      "y": -310
    },
    "data": {
      "type": "PERSON",
      "name": "Elena Petrov"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1002a",
    "position": {
      "x": 1190,
      "y": -160
    },
    "data": {
      "type": "EMAIL",
      "name": "elena@blueharbor[.]cy"
    },
    "type": "selectorNode",
    "parent": "1002",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1002b",
    "position": {
      "x": 1300,
      "y": -160
    },
    "data": {
      "type": "PHONE",
      "name": "+357-22-555-789"
    },
    "type": "selectorNode",
    "parent": "1002",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1003",
    "position": {
      "x": 1540,
      "y": -310
    },
    "data": {
      "type": "PERSON",
      "name": "Dmitri Ivanov"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": true,
    "dragging": false
  },
  {
    "id": "1003a",
    "position": {
      "x": 1540,
      "y": -160
    },
    "data": {
      "type": "EMAIL",
      "name": "dmitri@eds[.]sg"
    },
    "type": "selectorNode",
    "parent": "1003",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1003b",
    "position": {
      "x": 1650,
      "y": -160
    },
    "data": {
      "type": "PHONE",
      "name": "+65-9123-4567"
    },
    "type": "selectorNode",
    "parent": "1003",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1004",
    "position": {
      "x": 2350,
      "y": -310
    },
    "data": {
      "type": "PERSON",
      "name": "Chen Li"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1004a",
    "position": {
      "x": 2350,
      "y": -160
    },
    "data": {
      "type": "EMAIL",
      "name": "chen.li@finbridge[.]bz"
    },
    "type": "selectorNode",
    "parent": "1004",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1004b",
    "position": {
      "x": 2460,
      "y": -160
    },
    "data": {
      "type": "PHONE",
      "name": "+501-22-123-4567"
    },
    "type": "selectorNode",
    "parent": "1004",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1005",
    "position": {
      "x": 1470,
      "y": 120
    },
    "data": {
      "type": "PERSON",
      "name": "Sophia Reyes"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1005a",
    "position": {
      "x": 1470,
      "y": 270
    },
    "data": {
      "type": "EMAIL",
      "name": "sophia@westbank[.]cz"
    },
    "type": "selectorNode",
    "parent": "1005",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1005b",
    "position": {
      "x": 1580,
      "y": 270
    },
    "data": {
      "type": "PHONE",
      "name": "+420-777-888-999"
    },
    "type": "selectorNode",
    "parent": "1005",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1006",
    "position": {
      "x": 2020,
      "y": -310
    },
    "data": {
      "type": "PERSON",
      "name": "Alexei Morozov"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1006a",
    "position": {
      "x": 1910,
      "y": -160
    },
    "data": {
      "type": "EMAIL",
      "name": "morozov@greenbit[.]ee"
    },
    "type": "selectorNode",
    "parent": "1006",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1006b",
    "position": {
      "x": 2020,
      "y": -160
    },
    "data": {
      "type": "PHONE",
      "name": "+372-555-1234"
    },
    "type": "selectorNode",
    "parent": "1006",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1150",
    "position": {
      "x": 210,
      "y": -310
    },
    "data": {
      "type": "COMPANY",
      "name": "Northstar Manufacturing (Victim)"
    },
    "type": "selectorNode",
    "parent": "1000",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1301",
    "position": {
      "x": 100,
      "y": -160
    },
    "data": {
      "type": "DOMAIN",
      "name": "northstar-corp[.]com"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1302",
    "position": {
      "x": 100,
      "y": -10
    },
    "data": {
      "type": "HOST",
      "name": "HQ Firewall"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1303",
    "position": {
      "x": 100,
      "y": 140
    },
    "data": {
      "type": "IP",
      "name": "203.0.113.50"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1304",
    "position": {
      "x": 210,
      "y": -160
    },
    "data": {
      "type": "DOMAIN",
      "name": "vpn.northstar[.]com"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1305",
    "position": {
      "x": 210,
      "y": -10
    },
    "data": {
      "type": "HOST",
      "name": "VPN Gateway"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1306",
    "position": {
      "x": 210,
      "y": 140
    },
    "data": {
      "type": "IP",
      "name": "203.0.113.51"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1401",
    "position": {
      "x": 510,
      "y": 50
    },
    "data": {
      "type": "DOMAIN",
      "name": "secure-update[.]net"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1402",
    "position": {
      "x": 510,
      "y": 200
    },
    "data": {
      "type": "IP",
      "name": "185.244.25.17"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1403",
    "position": {
      "x": 510,
      "y": 350
    },
    "data": {
      "type": "HOST",
      "name": "VPS St. Petersburg"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1404",
    "position": {
      "x": 2100,
      "y": -10
    },
    "data": {
      "type": "DOMAIN",
      "name": "c2.nightfall[.]org"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1405",
    "position": {
      "x": 2100,
      "y": 110
    },
    "data": {
      "type": "IP",
      "name": "185.244.25.18"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "1501",
    "position": {
      "x": 2740,
      "y": -160
    },
    "data": {
      "type": "INFORMATION",
      "name": "Darknet Market: Hydra Redux"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2001",
    "position": {
      "x": 2740,
      "y": -10
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1DARKstartBTCxxxxxxxxxxxxxxxxx1"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2002",
    "position": {
      "x": 2630,
      "y": 140
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1DARKa1BTCxxxxxxxxxxxxxxxxx2"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2003",
    "position": {
      "x": 2630,
      "y": 290
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1DARKa2BTCxxxxxxxxxxxxxxxxx3"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2004",
    "position": {
      "x": 2520,
      "y": 440
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1DARKa3BTCxxxxxxxxxxxxxxxxx4"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2005",
    "position": {
      "x": 2410,
      "y": 590
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1DARKa4BTCxxxxxxxxxxxxxxxxx5"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2101",
    "position": {
      "x": 2300,
      "y": 590
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1SIDE1BTCxxxxxxxxxxxxxxxxxA"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2102",
    "position": {
      "x": 2630,
      "y": 740
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1SIDE2BTCxxxxxxxxxxxxxxxxxB"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2103",
    "position": {
      "x": 2520,
      "y": 740
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1SIDE3BTCxxxxxxxxxxxxxxxxxC"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2201",
    "position": {
      "x": 2180,
      "y": 520
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "MixerWalletA"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2202",
    "position": {
      "x": 2040,
      "y": 580
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "MixerWalletB"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2301",
    "position": {
      "x": 1820,
      "y": 450
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1EXITcorp1BTCxxxxxxxxxx"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "2302",
    "position": {
      "x": 1820,
      "y": 570
    },
    "data": {
      "type": "CRYPTOCURRENCY",
      "name": "1EXITmule1BTCxxxxxxxxxx"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "3001",
    "position": {
      "x": 2240,
      "y": -10
    },
    "data": {
      "type": "DOCUMENT",
      "name": "Wire Receipts – FinBridge Consulting"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "3002",
    "position": {
      "x": 2740,
      "y": 140
    },
    "data": {
      "type": "LIST",
      "name": "Peeling Chain Transaction Log"
    },
    "type": "selectorNode",
    "measured": {
      "width": 41,
      "height": 40
    },
    "targetPosition": "top",
    "sourcePosition": "bottom",
    "selected": false,
    "dragging": false
  },
  {
    "id": "00da6499-14e6-4686-b21b-a026b3e0bb4f",
    "type": "ResizableNodeSelected",
    "position": {
      "x": 2670,
      "y": 380
    },
    "data": {
      "label": "Structuring of Bitcoin",
      "style": {
        "background": "rgba(225,0,255,0.2)",
        "fontSize": "32"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": "50px",
      "width": "350px",
      "cursor": "move"
    },
    "measured": {
      "width": 350,
      "height": 50
    },
    "selected": false,
    "dragging": false
  },
  {
    "id": "5f3c1080-10a0-431e-b664-2d7ee0194da4",
    "type": "ResizableNodeSelected",
    "position": {
      "x": 890,
      "y": -70
    },
    "data": {
      "label": "NIGHTHAVEN operators",
      "style": {
        "background": "rgba(229,192,6,0.2)",
        "fontSize": "28"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": "50px",
      "width": "350px",
      "cursor": "move"
    },
    "measured": {
      "width": 1270,
      "height": 60
    },
    "selected": false,
    "dragging": false,
    "width": 1270,
    "height": 60,
    "resizing": false
  },
  {
    "id": "f535f995-d174-4c51-b1e0-573029a7c0ec",
    "type": "ResizableNodeSelected",
    "position": {
      "x": 750,
      "y": -820
    },
    "data": {
      "label": "Operation NIGHTHAVEN",
      "style": {
        "background": "rgba(0,250,187,0.2)",
        "fontSize": "124"
      }
    },
    "style": {
      "zIndex": -1000,
      "height": "50px",
      "width": "350px",
      "cursor": "move"
    },
    "measured": {
      "width": 1740,
      "height": 160
    },
    "selected": false,
    "width": 1740,
    "height": 160,
    "resizing": false,
    "dragging": false
  }
] as Node[];



export const initialEdges: Edge[] = [
    {
      "id": "e1001-1101",
      "source": "1001",
      "target": "1101",
      "label": "Member",
      "animated": false
    },
    {
      "id": "e1002-1102",
      "source": "1002",
      "target": "1102",
      "label": "Owner",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1003-1103",
      "source": "1003",
      "target": "1103",
      "label": "Consultant",
      "animated": true,
      "selected": false
    },
    {
      "id": "e1004-1104",
      "source": "1004",
      "target": "1104",
      "label": "Registered Agent",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1005-1105",
      "source": "1005",
      "target": "1105",
      "label": "Director",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1006-1106",
      "source": "1006",
      "target": "1106",
      "label": "Exploit Dev",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1001-1001a",
      "source": "1001",
      "target": "1001a",
      "label": "Email",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1001-1001b",
      "source": "1001",
      "target": "1001b",
      "label": "Phone",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1002-1002a",
      "source": "1002",
      "target": "1002a",
      "label": "Email",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1002-1002b",
      "source": "1002",
      "target": "1002b",
      "label": "Phone",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1003-1003a",
      "source": "1003",
      "target": "1003a",
      "label": "Email",
      "animated": true,
      "selected": false
    },
    {
      "id": "e1003-1003b",
      "source": "1003",
      "target": "1003b",
      "label": "Phone",
      "animated": true,
      "selected": false
    },
    {
      "id": "e1004-1004a",
      "source": "1004",
      "target": "1004a",
      "label": "Email",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1004-1004b",
      "source": "1004",
      "target": "1004b",
      "label": "Phone",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1005-1005a",
      "source": "1005",
      "target": "1005a",
      "label": "Email",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1005-1005b",
      "source": "1005",
      "target": "1005b",
      "label": "Phone",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1006-1006a",
      "source": "1006",
      "target": "1006a",
      "label": "Email",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1006-1006b",
      "source": "1006",
      "target": "1006b",
      "label": "Phone",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1150-1301",
      "source": "1150",
      "target": "1301",
      "label": "Domain",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1301-1302",
      "source": "1301",
      "target": "1302",
      "label": "Hosted On",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1302-1303",
      "source": "1302",
      "target": "1303",
      "label": "IP",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1150-1304",
      "source": "1150",
      "target": "1304",
      "label": "VPN",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1304-1305",
      "source": "1304",
      "target": "1305",
      "label": "Hosted On",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1305-1306",
      "source": "1305",
      "target": "1306",
      "label": "IP",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1001-1401",
      "source": "1001",
      "target": "1401",
      "label": "Controls Domain",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1401-1402",
      "source": "1401",
      "target": "1402",
      "label": "Resolved To",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1402-1403",
      "source": "1402",
      "target": "1403",
      "label": "Hosted On",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1006-1404",
      "source": "1006",
      "target": "1404",
      "label": "Controls C2",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1404-1405",
      "source": "1404",
      "target": "1405",
      "label": "Resolved To",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1501-2001",
      "source": "1501",
      "target": "2001",
      "label": "Ransom Payment",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2001-2002",
      "source": "2001",
      "target": "2002",
      "label": "Tx 20 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2002-2003",
      "source": "2002",
      "target": "2003",
      "label": "Tx 19.5 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2003-2004",
      "source": "2003",
      "target": "2004",
      "label": "Tx 19.0 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2004-2005",
      "source": "2004",
      "target": "2005",
      "label": "Tx 18.5 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2002-2101",
      "source": "2002",
      "target": "2101",
      "label": "Peel 0.3 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2003-2102",
      "source": "2003",
      "target": "2102",
      "label": "Peel 0.2 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2004-2103",
      "source": "2004",
      "target": "2103",
      "label": "Peel 0.1 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2005-2201",
      "source": "2005",
      "target": "2201",
      "label": "To Mixer A",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2101-2201",
      "source": "2101",
      "target": "2201",
      "label": "Side Peel",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2102-2202",
      "source": "2102",
      "target": "2202",
      "label": "Side Peel",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2103-2202",
      "source": "2103",
      "target": "2202",
      "label": "Side Peel",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2201-2202",
      "source": "2201",
      "target": "2202",
      "label": "Shuffled Output",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2202-2301",
      "source": "2202",
      "target": "2301",
      "label": "To Corp 15 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2202-2302",
      "source": "2202",
      "target": "2302",
      "label": "To Mule 2 BTC",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2301-1105",
      "source": "2301",
      "target": "1105",
      "label": "Deposit to WestBank Capital",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2302-1005",
      "source": "2302",
      "target": "1005",
      "label": "Controlled by Mule",
      "animated": false,
      "selected": false
    },
    {
      "id": "e1104-3001",
      "source": "1104",
      "target": "3001",
      "label": "Wire Transfers",
      "animated": false,
      "selected": false
    },
    {
      "id": "e2001-3002",
      "source": "2001",
      "target": "3002",
      "label": "Transaction Log",
      "animated": false,
      "selected": false
    },
    {
      "label": "Communicates Using",
      "source": "1501",
      "target": "1003",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1501-1003",
      "animated": true,
      "selected": false
    },
    {
      "label": "Communicates Using",
      "source": "1101",
      "target": "1001",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1001",
      "animated": false,
      "selected": false
    },
    {
      "label": "Communicates Using",
      "source": "1101",
      "target": "1002",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1002",
      "animated": false,
      "selected": false
    },
    {
      "label": "Communicates Using",
      "source": "1101",
      "target": "1501",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1501",
      "animated": false,
      "selected": false
    },
    {
      "label": "Communicates Using",
      "source": "1101",
      "target": "1003",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1003",
      "selected": false,
      "animated": true
    },
    {
      "label": "Communicates Using",
      "source": "1101",
      "target": "1006",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1006",
      "animated": false,
      "selected": false
    },
    {
      "label": "Linked to",
      "source": "1101",
      "target": "1004",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1004",
      "animated": false,
      "selected": false
    },
    {
      "label": "Linked to",
      "source": "1101",
      "target": "1005",
      "type": "floating",
      "data":{
        "classification": "Public",
        "restrictions": [],
      },
      "id": "xy-edge__1101-1005",
      "animated": false,
      "selected": false
    }
    ];