const SRC_IP = [1, 1, 1, 1];
const DST_IP = [2, 2, 2, 2];
const SRC_PORT = 50000;
const DST_PORT = 2775;

/** Internet checksum (RFC 1071). */
function checksum(data: number[]): number {
    let sum = 0;
    for (let i = 0; i < data.length; i += 2) {
        sum += ((data[i] ?? 0) << 8) | (data[i + 1] ?? 0);
    }
    while (sum > 0xffff) {
        sum = (sum & 0xffff) + (sum >>> 16);
    }

    return ~sum & 0xffff;
}

const u16 = (v: number) => [(v >>> 8) & 0xff, v & 0xff];
const u32 = (v: number) => [(v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff];
const u32le = (v: number) => [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff];
const u16le = (v: number) => [v & 0xff, (v >>> 8) & 0xff];

/** A PCAP file with the PDU as the payload of one TCP segment 1.1.1.1:50000 -> 2.2.2.2:2775 (Ethernet/IPv4/TCP). */
export function buildPcap(pdu: Uint8Array, date = new Date()): Uint8Array {
    const payload = Array.from(pdu);

    const tcp = [...u16(SRC_PORT), ...u16(DST_PORT), ...u32(1), ...u32(1), 0x50, 0x18, ...u16(65535), 0, 0, 0, 0, ...payload];
    const pseudo = [...SRC_IP, ...DST_IP, 0, 6, ...u16(tcp.length), ...tcp];
    const tcpSum = checksum(pseudo);
    tcp[16] = tcpSum >>> 8;
    tcp[17] = tcpSum & 0xff;

    const ip = [0x45, 0, ...u16(20 + tcp.length), 0, 0, 0x40, 0, 64, 6, 0, 0, ...SRC_IP, ...DST_IP];
    const ipSum = checksum(ip);
    ip[10] = ipSum >>> 8;
    ip[11] = ipSum & 0xff;

    const eth = [0x02, 0, 0, 0, 0, 0x02, 0x02, 0, 0, 0, 0, 0x01, 0x08, 0x00];
    const frame = [...eth, ...ip, ...tcp];

    const seconds = Math.floor(date.getTime() / 1000);
    const micros = (date.getTime() % 1000) * 1000;

    return Uint8Array.from([
        // global header: magic, v2.4, thiszone, sigfigs, snaplen, linktype 1 = Ethernet
        ...u32le(0xa1b2c3d4),
        ...u16le(2),
        ...u16le(4),
        ...u32le(0),
        ...u32le(0),
        ...u32le(65535),
        ...u32le(1),
        // record header
        ...u32le(seconds),
        ...u32le(micros),
        ...u32le(frame.length),
        ...u32le(frame.length),
        ...frame,
    ]);
}

export function downloadPcap(pdu: Uint8Array, name = "smpp.pcap"): void {
    const url = URL.createObjectURL(new Blob([buildPcap(pdu) as BlobPart], { type: "application/vnd.tcpdump.pcap" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}
