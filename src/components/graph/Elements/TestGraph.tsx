import { Node, Edge } from '@xyflow/react';


export const initialNodes = [
  {
    id: "11",
    type: "ResizableNodeSelected",
    data: {
      label: "Group A",
      style: {
        background: "rgba(255,0,0,0.2)",
        fontSize: "20"
      }
    },
    dragging: false,
    position: { x: 210, y: 85 },
    style: {
      zIndex: -1000,
      height: "300px",
      width: "450px"
    }
  },
  {
    id: "7",
    position: { x: 600, y: 300 },
    data: {
      type: "PHONE",
      name: "+614987456"
    },
    type: "selectorNode",
    parent: "11"
  },
  {
    id: "8",
    position: { x: 220, y: 300 },
    data: {
      type: "FACEBOOK",
      name: "badguy1"
    },
    type: "selectorNode",
    parent: "11"
  },
  {
    id: "9",
    position: { x: 410, y: 120 },
    data: {
      type: "PERSON",
      name: "Person A"
    },
    type: "selectorNode",
    parent: "11"
  },
  {
    id: "10",
    position: { x: 410, y: 300 },
    data: {
      type: "EMAIL",
      name: "badguy1@badguys.com"
    },
    type: "selectorNode",
    parent: "11"
  },

  {
    id: "12",
    position: { x: 750, y: 120 },
    data: {
      type: "PERSON",
      name: "Person B"
    },
    type: "selectorNode"
  },
  {
    id: "13",
    position: { x: 750, y: 300 },
    data: {
      type: "EMAIL",
      name: "badguy2@badguys.com"
    },
    type: "selectorNode"
  },
  {
    id: "14",
    position: { x: 600, y: 450 },
    data: {
      type: "EMAIL",
      name: "badguy3@badguys.com"
    },
    type: "selectorNode"
  },
  {
    id: "15",
    position: { x: 750, y: 450 },
    data: {
      type: "EMAIL",
      name: "badguy4@badguys.com"
    },
    type: "selectorNode"
  },
  {
    id: "16",
    position: { x: 900, y: 450 },
    data: {
      type: "EMAIL",
      name: "badguy5@badguys.com"
    },
    type: "selectorNode"
  },
  {
    id: "17",
    position: { x: 1050, y: 300 },
    data: {
      type: "EMAIL",
      name: "badguy6@badguys.com"
    },
    type: "selectorNode"
  },
  {
    id: "18",
    position: { x: 1050, y: 120 },
    data: {
      type: "PERSON",
      name: "Person C"
    },
    type: "selectorNode"
  },
  {
    id: "19",
    position: { x: 1050, y: 0 },
    data: {
      type: "INVESTIGATION",
      name: "Investigation IRONSIDE"
    },
    type: "selectorNode"
  },
  {
    id: "20",
    position: { x: 1250, y: 300 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71"
    },
    type: "selectorNode"
  },
  {
    id: "21",
    position: { x: 1500, y: 100 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71"
    },
    type: "selectorNode"
  },
  {
    id: "22",
    position: { x: 1500, y: 200 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71"
    },
    type: "selectorNode"
  },
  {
    id: "23",
    position: { x: 1500, y: 300 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71"
    },
    type: "selectorNode"
  },
  {
    id: "24",
    position: { x: 1500, y: 400 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71",
      badge: ""
    },
    type: "selectorNode"
  },
  {
    id: "25",
    position: { x: 1500, y: 500 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71",
      badge: ""
    },
    type: "selectorNode"
  },
  {
    id: "26",
    position: { x: 1750, y: 300 },
    data: {
      type: "CRYPTOCURRENCY",
      name: "BTC: 1Lbcfr7sAHTD9CgdQo3HTMTkV8LK4ZnX71",
      badge: ""
    },
    type: "selectorNode"
  }
] as Node[] ;

export const initialEdges = [
  {
    id: "e9-10",
    source: "9",
    target: "10",
    data: {
      type: "COMMUNICATES_USING"
    }
  },
  {
    id: "e9-8",
    source: "9",
    target: "8"
  },
  {
    id: "e9-7",
    source: "9",
    target: "7"
  },
  {
    id: "e9-12",
    source: "9",
    target: "12",
    label: "KNOWN ASSOCIATE OF"
  },
  {
    id: "e12-13",
    source: "12",
    target: "13",
    label: "COMMUNICATES USING"
  },
  {
    id: "e13-14",
    source: "13",
    target: "14",
    label: "COMMUNICATES WITH"
  },
  {
    id: "e13-15",
    source: "13",
    target: "15",
    label: "COMMUNICATES WITH"
  },
  {
    id: "e13-16",
    source: "13",
    target: "16",
    label: "COMMUNICATES WITH"
  },
  {
    id: "e16-17",
    source: "16",
    target: "17",
    label: "COMMUNICATES WITH"
  },
  {
    id: "e18-17",
    source: "18",
    target: "17",
    label: "COMMUNICATES USING"
  },
  {
    id: "e19-18",
    source: "19",
    target: "18",
    label: "INVESTIGATED"
  },
  {
    id: "e18-20",
    source: "18",
    target: "20",
    label: "OWNER OF"
  },
  {
    id: "e20-21",
    source: "20",
    target: "21",
    label: "MADE PAYMENT 0.2BTC"
  },
  {
    id: "e20-22",
    source: "20",
    target: "22",
    label: "MADE PAYMENT 0.16BTC"
  },
  {
    id: "e20-23",
    source: "20",
    target: "23",
    label: "MADE PAYMENT 0.314BTC"
  },
  {
    id: "e20-24",
    source: "20",
    target: "24",
    label: "MADE PAYMENT 0.05BTC"
  },
  {
    id: "e20-25",
    source: "20",
    target: "25",
    label: "MADE PAYMENT 0.2BTC"
  },
  {
    id: "e21-26",
    source: "21",
    target: "26",
    label: "MADE PAYMENT 0.2BTC"
  },
  {
    id: "e22-26",
    source: "22",
    target: "26",
    label: "MADE PAYMENT 0.16BTC"
  },
  {
    id: "e23-26",
    source: "23",
    target: "26",
    label: "MADE PAYMENT 0.314BTC"
  },
  {
    id: "e24-26",
    source: "24",
    target: "26",
    label: "MADE PAYMENT 0.05BTC"
  },
  {
    id: "e25-26",
    source: "25",
    target: "26",
    label: "MADE PAYMENT 0.05BTC"
  }
] as Edge[];
