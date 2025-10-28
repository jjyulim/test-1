var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama_outdoor",
      "name": "panorama_outdoor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.07655488230614793,
          "pitch": 0.20881270464502677,
          "rotation": 0,
          "target": "1-panorama_int"
        },
        {
          "yaw": 0.9639878144308298,
          "pitch": 0.09210800113523021,
          "rotation": 0,
          "target": "3-garden"
        },
        {
          "yaw": -1.172212916012061,
          "pitch": 0.016210332257266202,
          "rotation": 0,
          "target": "2-panorama_int2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.3838686208424207,
          "pitch": -0.42509689537366135,
          "title": "노출콘크리트 전원주택",
          "text": "서울전원주택<div>대지 : 00평</div>"
        }
      ]
    },
    {
      "id": "1-panorama_int",
      "name": "panorama_int",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9693266271084102,
          "pitch": 0.04991119043922865,
          "rotation": 1.5707963267948966,
          "target": "0-panorama_outdoor"
        },
        {
          "yaw": -0.4851658406912822,
          "pitch": 0.006818085995433876,
          "rotation": 18.06415775814132,
          "target": "3-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama_int2",
      "name": "panorama_int2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.03177819052518238,
          "pitch": 0.16809865808781588,
          "rotation": 0,
          "target": "1-panorama_int"
        },
        {
          "yaw": 0.7430281366636393,
          "pitch": 0.025495597740972542,
          "rotation": 1.5707963267948966,
          "target": "0-panorama_outdoor"
        },
        {
          "yaw": -0.3166927702879416,
          "pitch": 0.011991700588939835,
          "rotation": 13.351768777756625,
          "target": "3-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-garden",
      "name": "garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9150299546260117,
          "pitch": 0.1320397884227198,
          "rotation": 4.71238898038469,
          "target": "1-panorama_int"
        },
        {
          "yaw": 3.0600851811836094,
          "pitch": -0.011170674103659906,
          "rotation": 5.497787143782138,
          "target": "2-panorama_int2"
        },
        {
          "yaw": 2.01549088735434,
          "pitch": 0.07303106756422295,
          "rotation": 11.780972450961727,
          "target": "0-panorama_outdoor"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
