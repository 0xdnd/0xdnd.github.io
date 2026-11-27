<div align="center">

# `>_ DANIEL DAYAN`

**Junior SOC Analyst & Penetration Tester**

[![Live Site](https://img.shields.io/badge/Portfolio-0xdnd.github.io-58b4ff?style=for-the-badge&logo=googlechrome&logoColor=black)](https://0xdnd.github.io)
[![ZeroBox](https://img.shields.io/badge/Source_Available-ZeroBox_v2.6.0-1d4472?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://ctftracker.com)
[![ZeroBox Traction](https://img.shields.io/badge/ZeroBox_Traction-20%2C000%2B_Visitors-58b4ff?style=for-the-badge&logo=googlechrome&logoColor=black)](https://ctftracker.com)
[![GitHub Repo](https://img.shields.io/badge/GitHub-0xdnd%2Fctf--tracker-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/0xdnd/ctf-tracker)
[![CTFs Solved](https://img.shields.io/badge/CTFs_Solved-60%2B_Rooted-1d4472?style=for-the-badge&logo=hackthebox&logoColor=white)](https://0xdnd.github.io/#labs)

</div>

---

## `>_` About

Junior SOC analyst and penetration tester trained on Cisco IOS XE, FortiGate NGFW, IBM QRadar SIEM, and Splunk SOAR across ITQ College's 650-hour Cyber Security Implementer program. Creator of ZeroBox (`ctftracker.com`), active home Active Directory lab operator, and 3-year IDF Service Coordinator experienced in confidential SLA-driven operations.

**Central Israel | Available immediately | Hebrew (Native) & English (Very Good)**

- **Creator of [ZeroBox](https://ctftracker.com) ([`0xdnd/ctf-tracker`](https://github.com/0xdnd/ctf-tracker))**: offline-first source-available (ZNSL-1.0) penetration testing workspace in React 18, TypeScript, Vite, Tailwind CSS, Zustand, Tauri desktop, IndexedDB, and Vitest (`v2.6.0`, zero telemetry). Generated **20,000+ unique visitors**, **55,000+ pageviews**, and **206,000+ requests** since Oct 7, 2026 (peak 1,999 on Nov 15), with 69 GitHub stars and 6 forks. Includes a catalog of **2,186 machines** (560 retired + 20 active HTB, 559 THM, 339 OffSec Proving Grounds, 708 VulnHub), 131 reverse shells with matching listeners, dynamic cheatsheets, multi-host Nmap scan parsing with attack graphs, a loot vault identifying 20+ hash formats, Markdown/HTML Writeup Studio, 90-day readiness analytics, and a 7-track 24h exam simulator (OSCP, CPTS, CRTO, OSEP, CRTP, PNPT, OSWE).
- **Enterprise Lab Architecture (ITQ College, 650 hours, 2024 - 2025)**: Cyber Security Implementer program (Cisco & Fortinet specialization; 400h instruction + 250h hands-on lab, completed alongside my final year of IDF service through an IDF-funded civilian program). Configured Cisco IOS XE routers/switches, a simulated two-site Israel-USA FortiGate NGFW topology with Site-to-Site IPsec VPN, Windows Server 2022 AD/GPO, Linux administration, IBM QRadar SIEM (`192.168.181.144/32`) with IBM WinCollect `10.1.8` over FortiGate `LAN-to-QRadar` (`Syslog TCP/UDP 514`, verified Windows Security Event ID `4720`), and Splunk SOAR.
- **Home Active Directory Lab (Personal)**: Independent AD domain with two domain-joined Windows hosts and a Linux VPN server used to practice end-to-end Kerberoasting, BloodHound AD reconnaissance, and defensive log visibility.
- **CTFs & Verified HTB Academy Transcript (Nov 21, 2026)**: **60+ machines rooted** across Hack The Box, TryHackMe, and picoCTF — including **2 active-season HTB roots** (`Reactor` & `Kobold`, zero spoilers) — plus **32 completed HTB Academy modules (100%)**, **262 targets compromised**, **1 path completed** (*Cracking into Hack the Box*), and **Top 5%** Academy rank (`xXDNDXx`, `#1826921`). Currently pursuing **HTB CPTS** and **HTB CWES**.
- **IDF Military Service (2022 - 2025, 3 years)**: Service Coordinator, Soldier Benefits — Israel Defense Forces (IDF). Investigated and resolved hundreds of sensitive eligibility cases in SAP ERP and CRM ticketing workflows under strict daily SLAs and data confidentiality.

---

## `>_` Featured Projects

### 1. [ZeroBox (`ctftracker.com`)](https://ctftracker.com) — CTF Tracker & Penetration Testing Workspace
- **Links**: [Live App (`ctftracker.com`)](https://ctftracker.com) | [Source-Available Repo (ZNSL-1.0, `0xdnd/ctf-tracker`)](https://github.com/0xdnd/ctf-tracker)
- **Problem**: Progress across thousands of HTB, TryHackMe, Proving Grounds, and VulnHub machines was scattered across notes and spreadsheets, with no realistic offline timed exam practice or structured evidence handling.
- **Built**: Offline-first React 18, TypeScript, Vite, Tailwind CSS, Zustand, Tauri desktop, IndexedDB, and Vitest suite (`v2.6.0`): 2,186 cataloged targets (560 retired + 20 active HTB, 559 THM, 339 Proving Grounds, 708 VulnHub), 131 reverse shells with matching listeners, dynamic cheatsheets, multi-host Nmap scan parser with attack graphs, loot vault identifying 20+ hash formats, Markdown/HTML Writeup Studio, 90-day readiness analytics, and a 7-track 24h exam simulator (OSCP, CPTS, CRTO, OSEP, CRTP, PNPT, OSWE).
- **Traction**: **20,000+ unique visitors**, **55,000+ pageviews**, and **206,000+ requests** since Oct 7, 2026 (launch day: 95; peak day Nov 15: 1,999); 69 GitHub stars, 6 forks; zero accounts and zero cloud telemetry.

### 2. Home Active Directory Lab (Personal)
- **Built**: Independent Active Directory domain with two domain-joined Windows hosts and a Linux VPN server for remote access.
- **Focus**: End-to-end Active Directory attack paths (Kerberoasting, BloodHound AD recon) paired with Windows security telemetry review.

---

## `>_` CTFs, SOC Detection & HTB Academy

| Metric | Verified Result | Scope |
| :--- | :--- | :--- |
| **60+** | Machines Rooted | Hack The Box, TryHackMe & picoCTF |
| **2 Active** | Live Season HTB Roots | Reactor & Kobold (zero spoilers) |
| **32** | HTB Academy Modules (100%) | Verified transcript (Nov 21, 2026) — 262 targets, Top 5% |

### Selected Attack-to-Detection Breakdown

| Target | Platform | Key Attack Vector | SOC Detection Angle |
| :--- | :--- | :--- | :--- |
| **TwoMillion** | Hack The Box | API enumeration, admin via API, command injection in `/api/v1/admin/vpn/generate`, CVE-2023-0386 OverlayFS kernel privesc | Audit API role changes and unusual child processes spawned by the web server |
| **Blue** | Hack The Box | MS17-010 EternalBlue: SMBv1 `srv.sys` remote code execution to `NT AUTHORITY\SYSTEM` | IDS signatures for MS17-010 SMBv1 traffic on port 445 and alerting on SMBv1 activity |
| **Cap** | Hack The Box | IDOR on PCAP export, plaintext credential sniffing, Python `cap_setuid` capability abuse | Alert on cleartext credential transfers and Linux `auditd` `execve` with `CAP_SETUID` capabilities |
| **Support** | TryHackMe | Pentest of Support Ops web platform from vulnerability discovery and exploitation to RCE | Monitor web server child shells, anomalous WAF/web requests, and unexpected outbound connections |

---

## `>_` About This Portfolio Architecture

- **Zero-build modular static site** built for GitHub Pages (`index.html`, `styles/tokens.css`, `styles/main.css`, `scripts/app.js`, `assets/zerobox-preview.png`, `assets/favicon.svg`, `og.png`).
- **Clean White-Navy / Dark-Navy visual system**: Crisp white-and-navy default light theme (`#ffffff`, `#132844`, `#1d4472`) with persistent black-navy dark mode toggle (`#040a15`, `#8db4e2`), `Archivo`, `Public Sans`, and `JetBrains Mono`, verified WCAG 2.1 AA contrast (`>= 5.39:1`) across both themes, real live ZeroBox `v2.6.0` workspace screenshot, expandable drawers for the 32-module HTB Academy transcript and interactive ITQ lab topology, and full `prefers-reduced-motion` support.
- **Security & quality hardened**: Strict Content Security Policy (`script-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, zero inline scripts/styles), zero `innerHTML` DOM sinks, `rel="noopener noreferrer"` on all external links, accessible WAI-ARIA tabs/zones/filters, and automated verification via `node scripts/verify_anchors.js` and `node scripts/verify_roster.js`.

---

## `>_` Find Me

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Daniel_Dayan-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/daniel-dayan-a66322352/)
[![GitHub](https://img.shields.io/badge/GitHub-@0xdnd-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/0xdnd)
[![ctftracker.com](https://img.shields.io/badge/ctftracker.com-ZeroBox_v2.6.0-1d4472?style=flat-square&logo=googlechrome&logoColor=white)](https://ctftracker.com)
[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-0xdnd.github.io-58b4ff?style=flat-square&logo=googlechrome&logoColor=black)](https://0xdnd.github.io/)

</div>
