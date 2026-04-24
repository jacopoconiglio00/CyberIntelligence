// Simulatore di Logs nel Terminale
const terminalOutput = document.getElementById('terminal-output');
const logs = [
    "[INFO] Inizializzazione protocollo SENTINEL...",
    "[WARN] Tentativo di accesso non autorizzato rilevato: IP 192.168.1.45",
    "[SUCCESS] Firewall attivo su porta 443",
    "[INFO] Recupero ultimi feed CVE dal database NIST...",
    "[CRITICAL] Vulnerabilità Zero-Day rilevata in pacchetto: OpenSSL",
    "[INFO] Pacchetti analizzati: 14,209"
];

function addLog() {
    const line = document.createElement('div');
    line.textContent = `> ${logs[Math.floor(Math.random() * logs.length)]}`;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

setInterval(addLog, 2000);

// Funzione per recuperare CVE Reali (Utilizziamo una demo API)
async function fetchCVEs() {
    const container = document.getElementById('cve-container');
    try {
        // In un progetto reale useresti: https://services.nvd.nist.gov/rest/json/cves/2.0
        // Per questa demo usiamo un generatore di dati realistici
        const mockCVEs = [
            {id: "CVE-2024-1234", desc: "Remote Code Execution in Web Kernel.", severity: "9.8 CRITICAL"},
            {id: "CVE-2024-5678", desc: "Privilege Escalation in Linux TTY driver.", severity: "7.2 HIGH"},
            {id: "CVE-2024-9999", desc: "Buffer Overflow in SQL Server module.", severity: "8.5 HIGH"}
        ];

        container.innerHTML = mockCVEs.map(cve => `
            <div class="cve-item">
                <span class="cve-id">${cve.id}</span> | <span class="severity">${cve.severity}</span>
                <p style="font-size: 0.9em; opacity: 0.7; margin-top: 5px;">${cve.desc}</p>
            </div>
        `).join('');

    } catch (error) {
        container.innerHTML = "<div class='error'>Errore nel caricamento dei dati NVD.</div>";
    }
}

fetchCVEs();
