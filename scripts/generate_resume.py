import asyncio
import pypdf
from playwright.async_api import async_playwright

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Daniel Dayan — Resume</title>
<style>
  @page {
    size: A4;
    margin: 9mm 13mm 9mm 13mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #1c2430;
    background: #ffffff;
    line-height: 1.33;
    font-size: 8.6pt;
    -webkit-font-smoothing: antialiased;
  }
  a {
    color: #1d4472;
    text-decoration: none;
  }
  .header {
    text-align: center;
    border-bottom: 1.5px solid #1d4472;
    padding-bottom: 7px;
    margin-bottom: 9px;
  }
  .name {
    font-size: 19pt;
    font-weight: 700;
    letter-spacing: 3.5px;
    color: #0f172a;
    text-transform: uppercase;
    margin-bottom: 2px;
  }
  .title {
    font-size: 9.6pt;
    font-weight: 700;
    color: #1d4472;
    margin-bottom: 4px;
  }
  .contacts {
    font-size: 8.3pt;
    color: #475569;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .contacts + .contacts {
    margin-top: 2px;
  }
  .contacts .sep {
    color: #94a3b8;
  }
  .contacts a {
    color: #1d4472;
    font-weight: 600;
  }
  .section {
    margin-bottom: 8px;
  }
  .section:last-child {
    margin-bottom: 0;
  }
  .section-title {
    font-size: 8.7pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #1d4472;
    letter-spacing: 1.4px;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 2px;
    margin-bottom: 5px;
  }
  .summary-text {
    font-size: 8.45pt;
    color: #1e293b;
    line-height: 1.36;
  }
  .summary-text strong {
    color: #0f172a;
    font-weight: 700;
  }
  .entry {
    margin-bottom: 6px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    font-size: 8.7pt;
    color: #0f172a;
    margin-bottom: 1.5px;
  }
  .entry-title {
    font-weight: 700;
  }
  .entry-title .muted {
    font-weight: 500;
    color: #64748b;
  }
  .entry-title a {
    color: #1d4472;
    font-weight: 600;
  }
  .entry-dates {
    font-size: 8.2pt;
    color: #64748b;
    font-weight: 500;
    white-space: nowrap;
  }
  .subline {
    font-size: 8.3pt;
    color: #1e293b;
    margin-top: 3px;
    margin-bottom: 3px;
  }
  .subline strong {
    color: #0f172a;
    font-weight: 700;
  }
  ul.bullets {
    margin-top: 1.5px;
    padding-left: 15px;
  }
  ul.bullets li {
    font-size: 8.3pt;
    color: #1e293b;
    margin-bottom: 2px;
    line-height: 1.32;
  }
  ul.bullets li:last-child {
    margin-bottom: 0;
  }
  ul.bullets li strong {
    color: #0f172a;
    font-weight: 700;
  }
  .skills-table {
    display: grid;
    grid-template-columns: 112px 1fr;
    row-gap: 3px;
    column-gap: 10px;
    font-size: 8.25pt;
    line-height: 1.3;
  }
  .skill-label {
    font-weight: 700;
    color: #0f172a;
  }
  .skill-value {
    color: #1e293b;
  }
</style>
</head>
<body>

<div class="header">
  <div class="name">Daniel Dayan</div>
  <div class="title">Junior SOC Analyst &nbsp;|&nbsp; Junior Penetration Tester</div>
  <div class="contacts">
    <span>Bnei Brak, Israel</span>
    <span class="sep">|</span>
    <span>Born 2003</span>
    <span class="sep">|</span>
    <a href="tel:+972549120911">054-912-0911</a>
    <span class="sep">|</span>
    <a href="mailto:danieldayan2512@gmail.com">danieldayan2512@gmail.com</a>
  </div>
  <div class="contacts">
    <a href="https://www.linkedin.com/in/daniel-dayan-a66322352/" target="_blank">LinkedIn</a>
    <span class="sep">|</span>
    <a href="https://github.com/0xdnd" target="_blank">GitHub</a>
    <span class="sep">|</span>
    <a href="https://ctftracker.com/" target="_blank">ctftracker.com</a>
  </div>
</div>

<div class="section">
  <div class="section-title">Professional Summary</div>
  <p class="summary-text">
    Junior cybersecurity practitioner with hands-on offensive and defensive lab experience. Rooted <strong>60+ CTF machines</strong>
    and completed <strong>32 HTB Academy modules</strong>. Graduate of ITQ&apos;s <strong>650-hour Cyber Security Implementer program</strong> (Cisco, FortiGate NGFW, Windows Server, IBM QRadar SIEM, Splunk SOAR). Independently engineered and launched <strong>ZeroBox</strong> (ctftracker.com), a penetration testing workspace that has reached <strong>20,000+ visitors</strong>. Three years of IDF service as a Staff Sergeant, handling confidential cases under daily SLAs. Currently preparing for the <strong>HTB CPTS and CWES</strong> certifications.
  </p>
</div>

<div class="section">
  <div class="section-title">Projects</div>

  <div class="entry">
    <div class="entry-header">
      <span class="entry-title">ZeroBox &ndash; CTF Tracker and Penetration Testing Workspace <span class="muted">|</span> <a href="https://ctftracker.com/" target="_blank">ctftracker.com</a></span>
      <span class="entry-dates">2026 &ndash; Present</span>
    </div>
    <ul class="bullets">
      <li>Engineered and launched an offline-first penetration testing workspace (web app and Tauri desktop app) in <strong>React</strong> and <strong>TypeScript</strong>, reaching <strong>20,000+ visitors</strong> since launch, with <strong>69 GitHub stars</strong> and 6 forks.</li>
      <li>Built a multi-host <strong>Nmap XML</strong> importer with one-click attack graph generation, eliminating manual transcription of hosts, ports and services during reconnaissance.</li>
      <li>Developed a masked credential and hash vault, a <strong>CVSS v3.1</strong> Markdown report generator, and a timed exam simulator for OSCP, CPTS, CRTO, OSEP, CRTP, PNPT and OSWE with one-click ZIP submission export.</li>
      <li>Curated a catalog of <strong>2,186</strong> Hack The Box, TryHackMe, Proving Grounds and VulnHub machines, 131 reverse shell templates and an 8-phase testing methodology.</li>
    </ul>
  </div>

  <div class="entry">
    <div class="entry-header">
      <span class="entry-title">Hack The Box &amp; CTFs &ndash; Labs and Academy</span>
      <span class="entry-dates">2025 &ndash; Present</span>
    </div>
    <ul class="bullets">
      <li>Rooted <strong>60+ machines</strong> across Hack The Box, TryHackMe and picoCTF, including 2 active Hack The Box machines, working each one end to end: reconnaissance, initial access, privilege escalation and full system compromise.</li>
      <li>Completed <strong>32 Academy modules</strong> (262 targets, Top 5%) and the Cracking into Hack The Box path, covering footprinting, shells and payloads, file transfers, password attacks, vulnerability assessment and reporting.</li>
      <li>Exploited <strong>OWASP Top 10</strong> vulnerabilities, including SQLi, XSS, command injection, insecure file upload, LFI/RFI, SSRF, SSTI, XXE, IDOR and broken authentication, using Burp Suite, ffuf, SQLMap and Metasploit.</li>
    </ul>
  </div>
</div>

<div class="section">
  <div class="section-title">Training and Education</div>

  <div class="entry">
    <div class="entry-header">
      <span class="entry-title">Cyber Security Implementer Program, ITQ <span class="muted">| 650 hours, Cisco and Fortinet track</span></span>
      <span class="entry-dates">2024 &ndash; 2025</span>
    </div>
    <ul class="bullets">
      <li><strong>Networking:</strong> Configured and hardened Cisco IOS XE routers and switches: VLANs and 802.1Q trunking, inter-VLAN routing, OSPF, RIPv2, HSRP, DHCP, NAT, ACLs, port security, and GRE and IPsec VPN tunnels.</li>
      <li><strong>Firewalls:</strong> Deployed FortiGate NGFW across a simulated two-site network (Israel and USA): firewall policies, Virtual IPs (static NAT), antivirus and web filtering profiles, and a site-to-site IPsec VPN.</li>
      <li><strong>Systems:</strong> Administered and hardened Windows Server 2022 (Active Directory, Group Policy, NTFS permissions, disk quotas, DHCP with MAC filtering) and Linux (Kali, Ubuntu: Netplan, SSH, SCP, tcpdump).</li>
      <li><strong>SIEM and SOAR:</strong> Deployed IBM QRadar SIEM with WinCollect agents, Windows audit policies and syslog forwarding through the FortiGate; set up Splunk SOAR.</li>
    </ul>
    <div class="subline"><strong>Certifications in progress:</strong> HTB Certified Penetration Testing Specialist (CPTS), HTB Certified Web Exploitation Specialist (CWES)</div>
  </div>

  <div class="entry">
    <div class="entry-header">
      <span class="entry-title">High School Diploma, Computer Science Major <span class="muted">| 10 units</span></span>
      <span class="entry-dates">2020 &ndash; 2022</span>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">Military Service</div>

  <div class="entry">
    <div class="entry-header">
      <span class="entry-title">Service Coordinator, Soldier Benefits, Israel Defense Forces <span class="muted">| Discharged as Staff Sergeant</span></span>
      <span class="entry-dates">2022 &ndash; 2025</span>
    </div>
    <ul class="bullets">
      <li>Investigated and resolved hundreds of confidential soldier entitlement cases in <strong>SAP</strong>, meeting daily SLAs with high accuracy.</li>
      <li>Triaged, prioritized and tracked complex escalations to resolution through <strong>CRM and ticketing</strong> workflows.</li>
    </ul>
  </div>
</div>

<div class="section">
  <div class="section-title">Technical Skills</div>
  <div class="skills-table">
    <div class="skill-label">Security operations</div>
    <div class="skill-value">IBM QRadar SIEM, WinCollect, Splunk SOAR, Windows Event Logs and audit policy, Syslog, log analysis, Cyber Kill Chain</div>
    <div class="skill-label">Offensive security</div>
    <div class="skill-value">Web application testing (OWASP Top 10), privilege escalation, password attacks, reconnaissance and OSINT, vulnerability assessment, CVSS v3.1</div>
    <div class="skill-label">Security tools</div>
    <div class="skill-value">Nmap, Burp Suite, OWASP ZAP, ffuf, SQLMap, Metasploit, Hydra, Hashcat, Wireshark, tcpdump</div>
    <div class="skill-label">Networking</div>
    <div class="skill-value">TCP/IP, OSI model, DNS, DHCP, HTTP/HTTPS, SMB, SSH, VLANs (802.1Q), OSPF, HSRP, NAT, ACLs, IPsec and GRE VPNs, Cisco IOS XE, FortiGate NGFW</div>
    <div class="skill-label">Systems</div>
    <div class="skill-value">Windows Server 2022 (Active Directory, GPO), Linux (Kali, Ubuntu), VMware</div>
    <div class="skill-label">Development</div>
    <div class="skill-value">TypeScript, React, JavaScript, SQL, Bash, Git, Python (basic)</div>
    <div class="skill-label">Languages</div>
    <div class="skill-value">Hebrew (native), English (professional working proficiency)</div>
  </div>
</div>

</body>
</html>
"""


async def generate():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 794, 'height': 1123})
        await page.set_content(html_content)
        pdf_bytes = await page.pdf(
            format='A4',
            print_background=True,
            margin={'top': '9mm', 'bottom': '9mm', 'left': '13mm', 'right': '13mm'}
        )
        with open('resume.pdf', 'wb') as f:
            f.write(pdf_bytes)
        await browser.close()


asyncio.run(generate())

reader = pypdf.PdfReader('resume.pdf')
print(f'NEW RESUME COMPILED! Total pages: {len(reader.pages)}')
