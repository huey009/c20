const puppeteer = require('puppeteer-core');
const axios = require('axios');

// ================= Configuration =================
const PROFILE_ID = 'k1jge4pq';
const ADS_POWER_API = 'http://local.adspower.net:50325';
const API_KEY = 'a9156af1cfdcaa76d96ded87137d77f3009300e51701fb85';
// ==========================================

// Paste your full rawCookies array here
const rawCookies =[
  {
    "name": "COMPASS",
    "value": "meet-ui=CgAQvvXF2AYaawAJa4lXZ8lNrGhFdwM8Chy9_iSaf_pEXQcmJq5nbgamDSZjBc0NGNYhTpiMY5NkdunnWPSwj0GqbUEiWuuR-_UnnmvBauryUUYUWsupi1s4z7Z0wHKQe0mLc7qw4NuCiE13-Lbn53BClzBWIAEwAQ",
    "domain": "meet.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "__Host-GAPSTS",
    "value": "gapsts-Ci0BVppel3JTIMuV6DZ6n1OEODt-lAQoa8O33dp_vR8bq-s4GoR1bob79LvI938QAQ==",
    "domain": "accounts.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "__Secure-BUCKET",
    "value": "CMQG",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "COMPASS",
    "value": "appsdev-apps-dev-script-publishing-api=CgAQ4PbG2AYagAEACWuJVxQ5J0KUGpglNAPIEZbID7XsA3Z845-ZJ54zRB4LYqNMXjZ8OS-p1HYBw7oiJJcaF1ZMdVuE51mmEBOO3Y6gcVbc2EREquFy-Ljuj6vcWhZYGxwUC2IQDcLNGfD-PqOAp4t6qD6bJVpDj-VP1Np2oxNyvmFtEfCpFLp_bzAB",
    "domain": "addons-pa.clients6.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "COMPASS",
    "value": "gmail_ps=CrMBAAlriVfVx7-Weh4kdYPtGcDVPKMWagLUAHZYkMjee8ktQXd9-YkZ5zMlmxwIXpJWTHSDr5S_Zg0EggbUA6Nyyyvj1QZ3HqW9Wa_SWMLYeZtDrb5kSGzQPuf0ocYDEFE0T01x5W40k8ZACLayPwOd24hSr9NHz6UJJ_QjBSA79Q2-41G1p-iHURSub8BIg9InaWG4eXgxO7isbRDG-1mNstgm9Zcxpc54bxY3t-zMFK-WhZQQhdG72AYa8AEACWuJV7dPKnC6AcBs2e_LHtzTfUiyGXIQKsMM8l-qhY0JjgjerH5N4QVkiefsZjIISVg5m61VPfL0G9rsRvp7QCly9hSxRGzpQ5YcRMgpnX7ofPmQJUHIC-Mia1ssfQpHIjKT2UsVRZZO8qpJoN0XR4343EzAHGohKDvcKEkqVVnMSPntv9GnSC2IpH761JAHKw1k5lzNdHD2mIzc10cIsQwR9oAPqePuh835BjNhnk-lzkJRrW-5zT80e6zVr0nAydOKyL8reYvl0YfU9Zn0_3VgWNl5XCTJBmDNXkVyMMRAmW-hhfq699HDawoZ3mQwAQ:gmail=CsIBAAlriVeJNNrjzNj2rM4G4WGfAKLTTlrRkGEtvbUJ5XBAMNs3EExXIw-3p4dRJ-ixXTC9A8EIzswJA9TCMOBJtPXWBfUNmynciTN8ID3KIrkyOeeM8G0aJRElkVGRDU7o-DaoKDnFcj7M60XrR2rP6GBIy3g0w2J7MwiYTob9Bk8_Cp3JXUNCngyJ56_nj_NKmuLbzolQByaxnffxe7Bd8Az5tVs1wH4ijdsH2hK7UOvdWMa1uiWX9qSoXQ0OlMgiyQEQj8q72AYa_wEACWuJV2KnDUey7Nejc54vBVqJ5jKLI-KFj97fjyIdE8bSTlhb66xohmR7IzHDjhRDLIdIBUI2xQpy58d9sxjXAWXVUmL5LKanFqAD9YXWtpU91HXXmpY6z2FIGhIhKd8dfgpnoC6mLND7VteNnOGzl00l7mWofPAQxi171ZVEem5_4hvSEviJpWlML1RdPLcjPn_o4eawbka9uo_r5VwxbCtKsnxkeJIm271jwVAFl1cgO0ElbxfWaS0GX8782iWvVLB3SDKDX8h333HTrINN5FADnh2qYIqb4yFFBTtd9yQb0h1buJmDhMpcNmmNNyxAry3bwF6y-61n4XkSplswAQ",
    "domain": "mail.google.com",
    "path": "/mail/u/0",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "NID",
    "value": "CrIDCAES5AIBM9Agl_MCECM6rfs5jF_W74JcpUs4Fxmwe9QiS8xaP6un3nd0tkz13DPqhoL0FVxWPOulRv2Fz1_p5pTXeYdze4gZtx1MJ7BVX-I2GGuDjo9o8S1RxKZO0eeg3TM-nWz4QV7VETNwMgAduLfYvPCyS6Q6mfphAf_njGoVJHHmundARN3Rko_OmHrfnggJAG6Oj4iUWj4pKd4fiGU8mbAQEpkyLy_d4WirGN8OoI08ssfAK6qOBnngd79JRINFCwuJyMaI_1z6ePBZCNG12MnwdZ7lXDbyq8uB7aLAtUmt4JckbDMpPBHJetPUKmUX_xb4P4safuHZzEqT-cyRlwy_TKJX6kHg4E49VG3moOYIXpQFH_JTXt4kPqags5tqCArQ_PgejS_S0PeLK8HDkvmU4Inzq6Up0VvB8CUCGJxm31TIrxmm36GY9sgeYknB0UgBBmn84L8X2lMao9fNrCUaPkd1yygBMkUBcEpCzxe-FXG-ppL-5fYGREwWO0PVbCxLX-dzq9fQqxN7cWRXXobK8X1zdgB35szlfoOV9p8R8oxwAfwpK68oOmzGCgU",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "COMPASS",
    "value": "dynamite-ui=CgAQ0qW42AYasgEACWuJV4BBr11Eu-Vfu-j-iHVv4xIL9a0zWYiHrR_KPNkdu5unpFmc6kCktS2k51V2NxSQNgUmnpGSjN1xb4bCag0lxY5yhkZJyZMR-QeByv2vsFlrLq13MeDjGnJkzUBsqyyOScRqmztLPrLegrITgTy3VgGF87ZkMxtL2ldgBfBgA9I0EvaUx5Pn3NtZvEIsHid78FmHaaWP0VhUJg6Q8JPpUBZK48_G00Mefe5Kvv19IAEwAQ:dynamite-frontend=CgAQjJC42AYasQEACWuJV0xWmbsbTopblZMNvm--tTZJppW7h2r5U-XFGtwLk3X57jaclQ9FLM2Hxaj-zKH1CVbGZa-qFvlzjBom9OFekyL-w1VNFgM-qhPIoMNtPhgv_tAAYfihQJjeCy5Syypsv1mZlcOmbTaHqTthRg8tgTkWcpOcn4qNj1ink8jdACwPZMEBFwF0cRnY30jaMOi-N3kFyUp_NndvxqowYyzZZdF5t3AFNON7XzJXtUsgATAB",
    "domain": "chat.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "SIDCC",
    "value": "APD_SKHBL0xTkHiNisvhy_Y_qlC0H_BysDjbHqi0dvekbFWRLY-eSrdi4NVwvP9mI-ZpR49RcEht",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-1PSIDCC",
    "value": "APD_SKFX8clF-KBA56GP_az8q8KIe-aOXdh22CTvQ9RutINcoO5ATexzGmESG_emEP2Kppyhv1w",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-1PSIDRTS",
    "value": "sidts-CjcBnJZzalknO3aavsTfQIQ7w72dR6rtGRV8tAM91qcwfZG-nEZ1t4z65EyS8A9lfqQvRVMh07KLEAA",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-1PSIDTS",
    "value": "sidts-CjcBnJZzalknO3aavsTfQIQ7w72dR6rtGRV8tAM91qcwfZG-nEZ1t4z65EyS8A9lfqQvRVMh07KLEAA",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-3PSIDCC",
    "value": "APD_SKEgTWNtPPZqQc456cpVd03AO4R51pstfAu8dO4u6ZD6waaYDqWl8tQzbgusoY_JEzYNrAM",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-3PSIDRTS",
    "value": "sidts-CjcBnJZzalknO3aavsTfQIQ7w72dR6rtGRV8tAM91qcwfZG-nEZ1t4z65EyS8A9lfqQvRVMh07KLEAA",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-3PSIDTS",
    "value": "sidts-CjcBnJZzalknO3aavsTfQIQ7w72dR6rtGRV8tAM91qcwfZG-nEZ1t4z65EyS8A9lfqQvRVMh07KLEAA",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "COMPASS",
    "value": "appsfrontendserver=CgAQn8S22AYaygEACWuJV2AmsU5-LDkTydg_WETTbmuc72r1i0C8JuwNKavgjY-FB0T51-1410asAo964w26cONLuYGCX_MLoZQwlfbHO47m2_Snuy4CwwHEYr4xiDJFJ0UIjmdWFgqkekhZOxgGFDNb_1574FH5hNm6V2076fKJNq4PU6NYPkaWW4N3qA0rmJxSxRsLo00wTOjRZH3BMOmOqUyBKyKY3O4-tgaaOnFDYGHsHhp9_0ptx14sRLl3d9OA2nhsZO9hn_Cd6SXYCLYyLLznIAEwAQ",
    "domain": "mail.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "COMPASS",
    "value": "appsfrontendserver=CgAQ6NXs1wYaygEACWuJV0s--6hn-gXpRvDi4KI65f6BdxYFcr00S3OuR5fgrkKOuyeRx-u8U1SxXs0SFn9e9RoLwgYpu_MRVgFS6j43oMBYeZxS-RLF5jQzOCEFuflBgRTuC_01JxCb0iIA6M18E9lQmKh21h_AgdXFG-L_0v9qr3iZhGT7wbmWpUYaENKM2BYx1B1sy4823gKckl2Dw95cIAEBVvMmZLyFhLA3RRV6Iyxj0w5p6THn6UyvZ3yWm_XQTUGERx59NY7dntEa9_qZplkGIAEwAQ:bigtop-sync=CsMBAAlriVdNyL1wY5Sl1B6Zo77issvgbHKzQ-kCTI-MGhW9bI1QsBlyAbDae_g5bcfktxzolROJ7EmGPDuzy3zjO19UF4OOQjhUa4EvUBTOwBzKD4SBfIm16cG5ZLBlaEUcYINEr01jXMSpG6jUkBoMrs0co2Pal1bLvwfabFl1gt0-LJzz3lii1fn9Al6OcUBhsai8ym6M7Hl9KPlV4Q7ezJ7_VHnlwgrnntBtrOl6m3NC1H55NMQGBCp68kq7RSw3W1tYEMfQu9gGGoACAAlriVeUK95db_1VXdQiRfWTH7F7_36CYNf5g18MrweQOqrEPbMYnJtAJ3FMleXUL1xGJ0Woyn8P8D_SB7PPx8n1f46M_SXAP37TGQVm7HaIGzVbEw70rKXvdW4ilfqCIscdPnwd5NysRXt45S128XW2l2TGpd8coLHL8P0fm6UQEjKe_VwWcpfNv8fP4WM-mNfBzgZfTKDVBN_RAdtAmZRlJT0Loc-DWYK63L--w2N1q0Z6g9FJPmwqCfiJCqB79ml0iNAtFwQziX0IdX3pPFYdvi0VKgUZQMxytCm_c7bH3ouHIKA8kpQHNAmXHVdJVVmySCxDDggwGWDQglRzODAB",
    "domain": "mail.google.com",
    "path": "/sync/u/0",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "SNID",
    "value": "ANBxh3j6BSPJ2aqaebTpRun-x_J7DNF-0--zyWGB4TX219hVnRwBm_B-fgDZ6RECT_kbI-szCM967nzvrpzZIt8FiOm3J5fuMco",
    "domain": ".google.com",
    "path": "/verify",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "UULE",
    "value": "j+WzEsMTIsMTc5NjMxMzQwMjUxODAwMCxudWxsLFsxMDYxNzk3MTAsMTIyOTY2NTc5NF0sbnVsbCw3MTMwMCxudWxsLDZd",
    "domain": "www.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "OTZ",
    "value": "8898598_24_24__24_",
    "domain": "ogs.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "AEC",
    "value": "Aaa9EJrfNyyeWzUJPtv4ezv6tQeJMa3QGL50khLCO6Ln9leO4K8fs6Qf3so",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "OSID",
    "value": "g.a000FQmf1ST51sgfUlmoF8oKATjPkZfTPAdbfkPySi8OVbsQsQHFr2cg0LmlvccFKOs0PyIzFwACgYKAfASARcSFQHGX2Mi2LBCrLr0KLdYmiIJIRPSFRoVAUF8yKpCvbFMKsY-hOASPG4Zhy6a0076",
    "domain": "myaccount.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "OTZ",
    "value": "8895799_24_24__24_",
    "domain": "myaccount.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "__Host-1PLSID",
    "value": "o.chat.google.com|o.mail.google.com|o.meet.google.com|o.myaccount.google.com|s.PH|s.youtube:g.a000FQmf1WwkvdtE1mZrjgTDtB7mchaEcTx_QpJglK5UsRd-om-CoTBv9cKHcfkIWS43-luf9wACgYKAVoSARcSFQHGX2MizeWc1CxuOYM9lvDLM2ynTxoVAUF8yKpHX6KinrGu6oZYfN0w6OJJ0076",
    "domain": "accounts.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "__Host-3PLSID",
    "value": "o.chat.google.com|o.mail.google.com|o.meet.google.com|o.myaccount.google.com|s.PH|s.youtube:g.a000FQmf1WwkvdtE1mZrjgTDtB7mchaEcTx_QpJglK5UsRd-om-C3GT9Y6gtwUkTxDbQZzhlfAACgYKAWgSARcSFQHGX2MizJg4MJnOl-p02nGq5BaaBxoVAUF8yKqP0rwJs2icBA2Q_dxYslrP0076",
    "domain": "accounts.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "__Secure-OSID",
    "value": "g.a000FQmf1ST51sgfUlmoF8oKATjPkZfTPAdbfkPySi8OVbsQsQHFx8fxZ4zGcL5S399ZdIHVTgACgYKAQISARcSFQHGX2MitHoiuBR5JWugb6JnoRAh4BoVAUF8yKoMUVRK9oiiZ_X0HQ2oAnN60076",
    "domain": "myaccount.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "APISID",
    "value": "duLYakpC83-XNZ1K/AgVgk_W72S4l-bHN2",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "HSID",
    "value": "AFsJSRmMusS8KOwJX",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "OSID",
    "value": "g.a000FQmf1WtrgSaN_F_bgWwaGyWMlexck-9uiIRSjASsyfGyt1JG4HBcj7gWFKkssgQlPywgYAACgYKAUoSARcSFQHGX2MizpRIQuPBc2GBIvm9wMmWChoVAUF8yKrPj-KXwZKq6HZKrdIgj-vU0076",
    "domain": "mail.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  },
  {
    "name": "SAPISID",
    "value": "GgrlE7h42dzcwaUN/ALGlOcicy1S7BJkBf",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "SID",
    "value": "g.a000FQmf1cOkh8KwZb7fXUW8AU-3OXY_Y2VsqkASzjYdV70ujUzj2a7xy0Jf7vsUJwQy0YhKvgACgYKAWcSARcSFQHGX2MiGgGoZMaL3GbqZvYa7wVI0BoVAUF8yKqDaQF41c7knTqhym6TrFQk0076",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "SSID",
    "value": "Atv3-_ky83bKKYOp9",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-1PAPISID",
    "value": "GgrlE7h42dzcwaUN/ALGlOcicy1S7BJkBf",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-1PSID",
    "value": "g.a000FQmf1cOkh8KwZb7fXUW8AU-3OXY_Y2VsqkASzjYdV70ujUzjhaaYf4zcopswjGHUq5Ed4QACgYKAT8SARcSFQHGX2Mi_5kmzYGcxbTViVs4B-l10BoVAUF8yKqtQgC_2rYpg2nTFZ3D8C140076",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-3PAPISID",
    "value": "GgrlE7h42dzcwaUN/ALGlOcicy1S7BJkBf",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-3PSID",
    "value": "g.a000FQmf1cOkh8KwZb7fXUW8AU-3OXY_Y2VsqkASzjYdV70ujUzj33EBjTy2XHg_Oj2hAW5S0QACgYKAeQSARcSFQHGX2Miv5Mss6a616N6I-Goq3Y-HhoVAUF8yKpLyhA6DbGGPv0WJMj1mBQU0076",
    "domain": ".google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": false,
    "session": true
  },
  {
    "name": "__Secure-OSID",
    "value": "g.a000FQmf1WtrgSaN_F_bgWwaGyWMlexck-9uiIRSjASsyfGyt1JG_olq30RZ71uRriOfeUmIrQACgYKAf0SARcSFQHGX2MixspZZF3z22oF_iP4vuOIixoVAUF8yKqp0wsOskFDhtvMdCDQGOeK0076",
    "domain": "mail.google.com",
    "path": "/",
    "secure": false,
    "httpOnly": false,
    "sameSite": "lax",
    "expirationDate": null,
    "hostOnly": true,
    "session": true
  }
];

/**
 * Normalise a cookie for Chrome's DevTools Protocol.
 * Sets secure + sameSite, handles __Host- prefix, converts expiry.
 */
function prepareCookie(c) {
    const isHostPrefix = c.name.startsWith('__Host-');

    const cookie = {
        name: c.name,
        value: c.value,
        path: c.path || '/',
        secure: true,
        httpOnly: c.httpOnly !== undefined ? c.httpOnly : true,
        sameSite: 'None',
    };

    if (isHostPrefix) {
        cookie.path = '/';
        // __Host- cookies must NOT have a domain
    } else {
        cookie.domain = c.domain || '.google.com';
    }

    // Honour explicit sameSite
    if (c.sameSite && c.sameSite !== 'unspecified') {
        let ss = String(c.sameSite).toLowerCase();
        if (ss === 'no_restriction') ss = 'none';
        if (['strict', 'lax', 'none'].includes(ss)) {
            cookie.sameSite = ss.charAt(0).toUpperCase() + ss.slice(1);
        }
    }

    if (c.expirationDate) {
        cookie.expires = c.expirationDate > 1e12
            ? Math.floor(c.expirationDate / 1000)
            : c.expirationDate;
    }

    return cookie;
}

/**
 * Returns true if the cookie is likely to be rejected by Chrome's size limit.
 */
function isOversized(cookie) {
    const estimated = (cookie.name || '').length
        + (cookie.value || '').length
        + (cookie.domain || '').length
        + (cookie.path || '').length
        + 50;
    return estimated > 4096;
}

/**
 * Strict validation: returns null if the cookie is valid for Chrome,
 * or a string reason if it should be rejected.
 */
function rejectionReason(c) {
    if (!c.name || typeof c.name !== 'string') {
        return 'empty name';
    }

    if (c.name.startsWith('__Host-')) {
        if (c.domain) return '__Host- must not have a domain';
        if (c.path !== '/') return '__Host- must have path=/';
        if (c.secure !== true) return '__Host- must be secure';
    }

    if (c.name.startsWith('__Secure-') && c.secure !== true) {
        return '__Secure- must be secure';
    }

    if (isOversized(c)) {
        return `oversized (${(c.value || '').length} chars value)`;
    }

    return null;
}

(async () => {
    let browser = null;

    try {
        // ---------- 1. Start AdsPower ----------
        console.log('[1/5] Starting AdsPower profile:', PROFILE_ID);
        const startResp = await axios.get(`${ADS_POWER_API}/api/v1/browser/start`, {
            params: { user_id: PROFILE_ID, open_tabs: 0, cdp_mask: 1 },
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        if (startResp.data.code !== 0) {
            throw new Error(`AdsPower failed to start: ${startResp.data.msg}`);
        }

        const wsEndpoint = startResp.data.data.ws.puppeteer;
        console.log('      WebSocket:', wsEndpoint);

        // ---------- 2. Connect Puppeteer ----------
        console.log('[2/5] Connecting Puppeteer...');
        browser = await puppeteer.connect({
            browserWSEndpoint: wsEndpoint,
            defaultViewport: null
        });

        const page = await browser.newPage();

        // ---------- 3. Navigate to google.com for cookie context ----------
        console.log('[3/5] Navigating to google.com...');
        try {
            await page.goto('https://www.google.com', {
                waitUntil: 'domcontentloaded',
                timeout: 30000
            });
        } catch (e) {
            console.log('      Navigation timeout, continuing.');
        }

        // ---------- 4. Prepare, filter, inject (per-cookie) ----------
        if (rawCookies.length === 0) {
            throw new Error('rawCookies is empty.');
        }

        const prepared = rawCookies.map(prepareCookie);
        const valid = [];
        const rejected = [];

        for (const c of prepared) {
            const reason = rejectionReason(c);
            if (reason) {
                rejected.push(`${c.name}: ${reason}`);
            } else {
                valid.push(c);
            }
        }

        console.log(`[4/5] Prepared ${prepared.length} cookies.`);
        console.log(`      Valid for injection: ${valid.length}`);
        if (rejected.length > 0) {
            console.log(`      ❌ Rejected ${rejected.length} cookie(s):`);
            rejected.forEach(r => console.log(`         - ${r}`));
        }

        // Inject one-by-one with individual error handling
        let injectedCount = 0;
        const failedCookies = [];

        for (const cookie of valid) {
            try {
                // For __Host- cookies, use `url` instead of `domain`
                if (cookie.name.startsWith('__Host-')) {
                    await page.setCookie({
                        ...cookie,
                        url: 'https://accounts.google.com' // context for __Host-
                    });
                } else {
                    await page.setCookie(cookie);
                }
                injectedCount++;
            } catch (err) {
                failedCookies.push(`${cookie.name}: ${err.message}`);
            }
        }

        console.log(`      Injected: ${injectedCount}`);
        if (failedCookies.length > 0) {
            console.log(`      ❌ Failed to inject ${failedCookies.length} cookie(s):`);
            failedCookies.forEach(f => console.log(`         - ${f}`));
        }

        // Verify what landed
        const stored = await page.cookies('https://www.google.com');
        const storedNames = new Set(stored.map(c => c.name));

        console.log(`      Stored for google.com: ${stored.length}`);

        // Core auth cookie check
        const coreAuth = ['SID', 'HSID', 'SSID', 'APISID', 'SAPISID',
                          '__Secure-1PSID', '__Secure-1PSIDTS', '__Secure-3PSID'];
        const missingCore = coreAuth.filter(n => !storedNames.has(n));
        if (missingCore.length > 0) {
            console.log(`      ❌ MISSING CORE AUTH: ${missingCore.join(', ')}`);
            console.log(`         Gmail login will NOT work without these.`);
        } else {
            console.log(`      ✅ All core auth cookies present.`);
        }

        // ---------- 5. Navigate to Gmail ----------
        console.log('[5/5] Navigating to Gmail...');
        try {
            await page.goto('https://mail.google.com', {
                waitUntil: 'networkidle2',
                timeout: 60000
            });
        } catch (navErr) {
            console.log('      Navigation timeout:', navErr.message);
        }

        // Detect login state
        const isLoggedIn = await page.evaluate(() => {
            const url = window.location.href;
            const title = document.title || '';
            const body = (document.body && document.body.innerText) || '';
            return url.includes('mail.google.com/mail/u/')
                || title.includes('Inbox')
                || document.querySelector('[aria-label="Search"]') !== null
                || body.includes('COMPOSE');
        }).catch(() => false);

        console.log('======================================');
        if (isLoggedIn) {
            console.log('✅ Gmail inbox detected.');
            console.log('👉 Re-export cookies from THIS session to get');
            console.log('   cookies bound to the current proxy IP.');
        } else {
            console.log('⚠️  Not logged in. Check:');
            console.log('   • Proxy IP in AdsPower matches the cookie origin IP');
            console.log('   • Core auth cookies were not dropped (see above)');
            console.log('   • If Google asks 2FA, complete it manually, then');
            console.log('     re-export cookies from this profile.');
        }
        console.log('======================================');

    } catch (error) {
        console.error('❌ Script error:', error.message);
        if (browser) {
            try { browser.disconnect(); } catch (_) {}
        }
    }
})();