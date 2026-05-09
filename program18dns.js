const dns = require('dns');

// 1. Resolve a domain name to its IP address (A Record)
dns.lookup('www.google.com', (err, address, family) => {
    if (err) {
        console.error('Error resolving domain:', err);
    } else {
        console.log('IP Address:', address);
        console.log('Address family:', family);
    }
});

// 2. Resolve the MX (Mail Exchange) record for a domain (e.g., for email routing)
dns.resolveMx('google.com', (err, addresses) => {
    if (err) {
        console.error('Error resolving MX records:', err);
    } else {
        console.log('MX Records:', addresses);
    }
});

// 3. Resolve the TXT (Text) record for a domain (e.g., for domain verification)
dns.resolveTxt('google.com', (err, records) => {
    if (err) {
        console.error('Error resolving TXT records:', err);
    } else {
        console.log('TXT Records:', records);
    }
});

// 4. Reverse DNS lookup to get domain name from IP address
dns.reverse('8.8.8.8', (err, hostnames) => {
    if (err) {
        console.error('Error with reverse DNS lookup:', err);
    } else {
        console.log('Hostnames for IP 8.8.8.8:', hostnames);
    }
});

// 5. Resolve the CNAME (Canonical Name) record for a domain (e.g., alias for a domain)
dns.resolveCname('www.google.com', (err, addresses) => {
    if (err) {
        console.error('Error resolving CNAME records:', err);
    } else {
        console.log('CNAME Records:', addresses);
    }
});
