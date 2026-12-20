import {
    Buffer,
    timelockEncrypt,
    timelockDecrypt,
    mainnetClient,
} from "https://esm.sh/tlock-js@0.9.0?deps=@noble/curves@1.4.0,@noble/hashes@1.4.0";

const client = mainnetClient();

const string = `-----BEGIN AGE ENCRYPTED FILE-----
YWdlLWVuY3J5cHRpb24ub3JnL3YxCi0+IHRsb2NrIDM1MTE3ODEyIDUyZGI5YmE3
MGUwY2MwZjZlYWY3ODAzZGQwNzQ0N2ExZjU0Nzc3MzVmZDNmNjYxNzkyYmE5NDYw
MGM4NGU5NzEKcDVWTXZkU3kwUEdad2JNcVNMbDcxQTlCZmt2TmcwekYzRDI3TDlq
VkFVVGtORk1zVjVWTmpuWjZxSndvY1huWgpGZjFyK0RnaHkxRkJsSDlaeGZXQXlW
VCt3TUIyOEgwNDVGSHU3Q3V0cmhwSmVFb1lkRDhIMTdLbE54U1J5YTVJClptOUdj
alJMUERmVlR1Mng4VVVsS0dTRUlDQW10NVlRaHdlb2pvS1dCdzgKLS0tIEdpV0JD
TkdsZ1VYWEE3YjNOQmt3bVZFdC9DY0M2SDRURzBCa2pzY1pBZG8KsXMp2DA4vlln
YiVm1myAqVbCECesK4HkIbIUKgxvpTbS86cbLq4K8JwaF42Xts0Al3qj3GhI4sH2
ls11e6YS2Fba+bTdUBd0/kK3s+BcBJ/Ks4Ie5bCsLgw=
-----END AGE ENCRYPTED FILE-----
`;

const test = `-----BEGIN AGE ENCRYPTED FILE-----
YWdlLWVuY3J5cHRpb24ub3JnL3YxCi0+IHRsb2NrIDM0OTczODEyIDUyZGI5YmE3
MGUwY2MwZjZlYWY3ODAzZGQwNzQ0N2ExZjU0Nzc3MzVmZDNmNjYxNzkyYmE5NDYw
MGM4NGU5NzEKaXBRSUhMbm1YMHNxNy9NSWt1QkM3bVpHNVA4RHRLNm1ERlNIQWlU
SGxRRHZiRTlIZHp6ZCtNZFNsMlhrZzFSbwpBL0NlT0VXa0VHUTlOOTZkSThvY3hL
cXl0emY3TmYzWWpmc0pUSHNZNWEwaGNFd3FXUHNVMk5iWFNobEFSU3I2CmtuYWJX
QWc2M3RQSzRDL3k0TTdqc1Exck9qeGE1QUxtN0RIMlpHK3dCUmcKLS0tIDBuM1Bz
VzQ3dVl3Y3YrN3o3YWtPOGVBSzY2ZHRWbFVjOXpuc0NReWtYM1EKKR8Wy3Jb4za+
dQuM1gmve815uHjAj0dHe9veUki4REcoFEmAzKiSmO7i91s=
-----END AGE ENCRYPTED FILE-----
`;

const test2 = `-----BEGIN AGE ENCRYPTED FILE-----
YWdlLWVuY3J5cHRpb24ub3JnL3YxCi0+IHRsb2NrIDM0OTc2OTMyIDUyZGI5YmE3
MGUwY2MwZjZlYWY3ODAzZGQwNzQ0N2ExZjU0Nzc3MzVmZDNmNjYxNzkyYmE5NDYw
MGM4NGU5NzEKckRqa3hYWGw5NWpmaDZTS1hvR2xLeDhIQ2lRMlRSUmF6QjRqckg2
ZFFIL2NXc0M2M2x4NFE0cVdSZHV6NlhHegpGcjBBNUhva3lsU3k5cFNjTXdPWk43
QVJtZ2RKczVFQkI2dFBnTi9URzRWeGk3eEg1ZW1CcUZ5eGhhNlFNazNHClpCWVNY
UllES3U1WGdOS0ZoOWh6TU9Sck9BUllZVmZuU0psTUFqNW9pQ0EKLS0tIGRheHk1
RTRHRUE1R1NPdnc0YmRPMVRFdXJyUHJFUEFVVG03SzJyRCtVNDAKQVOsVR86Nq2/
gNRygArub7c3N5zOF5nJW2AqyaY1ScBSl8Se+Q==
-----END AGE ENCRYPTED FILE-----
`;

let actual_ciphertext = string;

let has_decrypted = false;

let decrypted = "";

// renders text so newlines become real paragraphs instead of collapsing away
function formatText(container, text) {
    container.replaceChildren();
    for (const line of text.split(/\r?\n/)) {
        if (!line.trim()) continue;      // blank lines just add paragraph spacing
        const p = document.createElement("p");
        p.textContent = line;
        container.append(p);
    }
}

async function setDecrypted(decrypted_text) {
    decrypted = decrypted_text;
    has_decrypted = true;
    const el = document.querySelector("#text");
    await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: "ease" }).finished;
    formatText(el, decrypted_text);
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease" });
    document.getElementById("footer").textContent = "It have been unlocked now :3"
}

const POLL_MS = 3000;
let timer;

async function tryDecrypt() {
    try {
        if (has_decrypted) return;
        const plain = await timelockDecrypt(actual_ciphertext, client);
        if (has_decrypted) return;
        clearInterval(timer);
        await setDecrypted(plain.toString("utf8"));
    } catch (e) {
        if (!String(e.message).includes("too early")) {
            console.error("decrypt failed:", e);
        }
    }
}

document.querySelector("#text").textContent = actual_ciphertext;
timer = setInterval(tryDecrypt, POLL_MS);
