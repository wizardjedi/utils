import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./index-Cn54G7dJ.js";var s=a(r(),1),c={1:{id:`1`,label:`1`,title:`Introduction`,parent:null,children:[`1.1`,`1.2`,`1.3`,`1.4`],html:``},"1.1":{id:`1.1`,label:`1.1`,title:`SMPP Overview`,parent:`1`,children:[],html:`<div class="paragraph">
<p>The Short Message Peer to Peer (SMPP) protocol is an open, industry standard protocol designed to provide a flexible data communications interface for transfer of short message data between a Message Center, such as a Short Message Service Centre (SMSC), GSM Unstructured Supplementary Services Data (USSD) Server or other type of Message Center and a SMS application system, such as a WAP Proxy Server, EMail Gateway or other Messaging Gateway.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
For sake of brevity, the term SMSC will be used throughout this document to describe any SMPP 'server' entity to which an SMPP 'client', termed an External Short Message Entity (ESME), can be connected.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>SMPP Release v3.4 supports Digital Cellular Network technologies including:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>GSM</p>
</li>
<li>
<p>IS-95 (CDMA)</p>
</li>
<li>
<p>ANSI-136 (TDMA)</p>
</li>
<li>
<p>iDEN</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Using the SMPP protocol, an SMS application system called the 'External Short Message Entity' (ESME) may initiate an application layer connection with an SMSC over a TCP/IP or X.25 network connection and may then send short messages and receive short messages to and from the SMSC respectively. The ESME may also query, cancel or replace short messages using SMPP.</p>
</div>
<div class="paragraph">
<p>SMPP supports a full featured set of two-way messaging functions such as:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Transmit messages from an ESME to single or multiple destinations via the SMSC</p>
</li>
<li>
<p>An ESME may receive messages via the SMSC from other SME&#8217;s (e.g. mobile stations).</p>
</li>
<li>
<p>Query the status of a short message stored on the SMSC</p>
</li>
<li>
<p>Cancel or replace a short message stored on the SMSC</p>
</li>
<li>
<p>Send a registered short message (for which a ‘delivery receipt’ will be returned by the SMSC to the message originator)</p>
</li>
<li>
<p>Schedule the message delivery date and time</p>
</li>
<li>
<p>Select the message mode, i.e. datagram or store and forward</p>
</li>
<li>
<p>Set the delivery priority of the short message</p>
</li>
<li>
<p>Define the data coding type of the short message</p>
</li>
<li>
<p>Set the short message validity period</p>
</li>
<li>
<p>Associate a service type with each message e.g. voice mail notification</p>
</li>
</ul>
</div>`},"1.2":{id:`1.2`,label:`1.2`,title:`Scope`,parent:`1`,children:[],html:`<div class="paragraph">
<p>This document defines Version 3.4 of the SMPP protocol and specifies the command and response format to be used when implementing an SMPP v3.4 protocol interface.</p>
</div>
<div class="paragraph">
<p>It is intended for designers and implementers of an SMPP v3.4 interface between an SMSC and an External Short Message Entity (ESME), as illustrated in the following diagram.</p>
</div>
<div class="paragraph">
<div class="title">Figure 1-1: Context of SMPP in a Mobile Network</div>
<p><span class="image"><img src="/utils/assets/fig-1-1-CyCdwhs0.png" alt="fig 1 1"></span></p>
</div>`},"1.3":{id:`1.3`,label:`1.3`,title:`Glossary`,parent:`1`,children:[],html:`<div class="hdlist">
<table>
<tr>
<td class="hdlist1">
ACK
</td>
<td class="hdlist2">
<p>Acknowledgement</p>
</td>
</tr>
<tr>
<td class="hdlist1">
API
</td>
<td class="hdlist2">
<p>Application Programming Interface</p>
</td>
</tr>
<tr>
<td class="hdlist1">
CDR
</td>
<td class="hdlist2">
<p>Call Detail Record</p>
</td>
</tr>
<tr>
<td class="hdlist1">
ESME
</td>
<td class="hdlist2">
<p>External Short Message Entity. Refer to note[1]</p>
</td>
</tr>
<tr>
<td class="hdlist1">
ETSI
</td>
<td class="hdlist2">
<p>European Telecommunications Standards Institute</p>
</td>
</tr>
<tr>
<td class="hdlist1">
HEADER
</td>
<td class="hdlist2">
<p>Leading portion of the SMPP message, common to all SMPP PDUs</p>
</td>
</tr>
<tr>
<td class="hdlist1">
MB Message Bureau
</td>
<td class="hdlist2">
<p>This is typically an operator message bureau.</p>
</td>
</tr>
<tr>
<td class="hdlist1">
MSB
</td>
<td class="hdlist2">
<p>Most Significant Byte</p>
</td>
</tr>
<tr>
<td class="hdlist1">
MSC
</td>
<td class="hdlist2">
<p>Mobile Switching Centre</p>
</td>
</tr>
<tr>
<td class="hdlist1">
MS
</td>
<td class="hdlist2">
<p>Mobile Station</p>
</td>
</tr>
<tr>
<td class="hdlist1">
MWI
</td>
<td class="hdlist2">
<p>Message Waiting Indication</p>
</td>
</tr>
<tr>
<td class="hdlist1">
NACK
</td>
<td class="hdlist2">
<p>Negative Acknowledgement</p>
</td>
</tr>
<tr>
<td class="hdlist1">
NSAP
</td>
<td class="hdlist2">
<p>Network Service Access Point</p>
</td>
</tr>
<tr>
<td class="hdlist1">
PDU
</td>
<td class="hdlist2">
<p>Protocol Data Unit</p>
</td>
</tr>
<tr>
<td class="hdlist1">
PSSD
</td>
<td class="hdlist2">
<p>Process Unstructured Supplementary Services Data</p>
</td>
</tr>
<tr>
<td class="hdlist1">
PSSR
</td>
<td class="hdlist2">
<p>Process Unstructured Supplementary Services Request</p>
</td>
</tr>
<tr>
<td class="hdlist1">
SME
</td>
<td class="hdlist2">
<p>Short Message Entity</p>
</td>
</tr>
<tr>
<td class="hdlist1">
SMSC
</td>
<td class="hdlist2">
<p>Short Message Service Centre</p>
</td>
</tr>
<tr>
<td class="hdlist1">
SMPP
</td>
<td class="hdlist2">
<p>Short Message Peer to Peer Protocol</p>
</td>
</tr>
<tr>
<td class="hdlist1">
UDHI
</td>
<td class="hdlist2">
<p>User Data Header Indicator</p>
</td>
</tr>
<tr>
<td class="hdlist1">
URL
</td>
<td class="hdlist2">
<p>Uniform Resource Locator</p>
</td>
</tr>
<tr>
<td class="hdlist1">
USSN
</td>
<td class="hdlist2">
<p>Unstructured Supplementary Services Notification</p>
</td>
</tr>
<tr>
<td class="hdlist1">
USSR
</td>
<td class="hdlist2">
<p>Unstructured Supplementary Services Request</p>
</td>
</tr>
<tr>
<td class="hdlist1">
VMA
</td>
<td class="hdlist2">
<p>VoiceMail Alert</p>
</td>
</tr>
<tr>
<td class="hdlist1">
VPS
</td>
<td class="hdlist2">
<p>Voice Processing System</p>
</td>
</tr>
<tr>
<td class="hdlist1">
TIA
</td>
<td class="hdlist2">
<p>Telecommunications Industry Association</p>
</td>
</tr>
<tr>
<td class="hdlist1">
WAP
</td>
<td class="hdlist2">
<p>Wireless Application Protocol (<a href="http://www.wapforum.org" class="bare">http://www.wapforum.org</a>)</p>
</td>
</tr>
<tr>
<td class="hdlist1">
WCMP
</td>
<td class="hdlist2">
<p>Wireless Control Message Protocol</p>
</td>
</tr>
<tr>
<td class="hdlist1">
WDP
</td>
<td class="hdlist2">
<p>Wireless Datagram Protocol</p>
</td>
</tr>
</table>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="paragraph">
<p>In the context of this document ESME refers to such external sources and sinks of short messages as Voice Processing Systems, WAP Proxy Servers or Message Handling computers. It specifically excludes SMEs which are located within the Mobile Network, i.e., a mobile station (MS).</p>
</div>
</td>
</tr>
</table>
</div>`},"1.4":{id:`1.4`,label:`1.4`,title:`References`,parent:`1`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Ref.</th>
<th class="tableblock halign-left valign-top">Document Title</th>
<th class="tableblock halign-left valign-top">Document Number</th>
<th class="tableblock halign-left valign-top">Version Number</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GSM 03.40]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Technical Realisation of the Short Message Service Point to Point</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM 03.40http://www.etsi.fr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v5.7.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GSM 03.38]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">“Digital Cellular telecommunications system (Phase 2+); Alphabets and language specific information”.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GSM 03.38]<a href="http://www.etsi.fr" class="bare">http://www.etsi.fr</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v5.5.1Sept. ‘97</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GSM MAP 09.02]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM Mobile Application Part</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GSM MAP 09.02]<a href="http://www.etsi.fr" class="bare">http://www.etsi.fr</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v5.11.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[IS637]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Short Message Service for Spread Spectrum Systems</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TIA/EIA/IS-637-A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rev A</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[TSAR]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Teleservice Segmentation and Reassembly (TSAR)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TIA/EIA-136-620</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rev 0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CMT-136]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Short Message Service - Cellular Messaging Teleservice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TIA/EIA-136-710-A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rev A</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[GUTS]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">General UDP Transport Service (GUTS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TIA/EIA-136-750</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rev 0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[WAPARCH]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Wireless Application Protocol Architecture Specification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WAP Forumhttp://www.wapforum.org</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version 30-Apr.-1998</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[WCMP]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Wireless Control Message Protocol Specification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WAP Forumhttp://www.wapforum.org</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version 12-June-1998</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[WDP]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Wireless Datagram Protocol Specification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WAP Forumhttp://www.wapforum.org</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version 10-Feb.-1999</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[ITUT X.213]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open Systems Interconnection - Network Service Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[ITUT X.213]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">11/95</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">[KOR ITS]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PCS operators common standards for handset-SMS functionalities</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PCS standardization committeePCS-SMS-97-05-28</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.06 Rev 99-04-30</p></td>
</tr>
</tbody>
</table>`},2:{id:`2`,label:`2`,title:`SMPP Protocol Overview`,parent:null,children:[`2.1`,`2.2`,`2.3`,`2.4`,`2.5`,`2.6`,`2.7`,`2.8`,`2.9`,`2.10`,`2.11`],html:`<div class="paragraph">
<p>Short Message Peer to Peer (SMPP) protocol is an open message-transfer
protocol that enables short message entities (SMEs) outside the mobile
network to interface with an SMSC. Non-mobile entities that submit
messages to, or receive messages from an SMSC are known as External
Short Message Entities (ESMEs).</p>
</div>
<div class="paragraph">
<p>The SMPP protocol defines:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>a set of operations for the exchange of short messages between an ESME
and an SMSC</p>
</li>
<li>
<p>the data that an ESME application must exchange with an SMSC during
SMPP operations.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Subscribers to an SMS-capable Cellular Network may receive short
messages on a Mobile Station (MS) from one or more ESMEs. The means
whereby these messages arrive at the ESME via an interface other than
SMPP is beyond the scope of this document. However, examples of such
ESME applications include:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Voicemail alerts originating from a VPS (Voice Processing System),
indicating voice messages at a customer’s mailbox.</p>
</li>
<li>
<p>Numeric and alphanumeric paging services</p>
</li>
<li>
<p>Information services. For example, an application that enables mobile
subscribers to query currency rates or share-price information from a
database or the WWW and have it displayed as a short message on the
handsets.</p>
</li>
<li>
<p>Calls directly dialled or diverted to a message-bureau operator, who
forwards the message to the SMSC, for onward delivery to a subscriber’s
handset.</p>
</li>
<li>
<p>A fleet management application that enables a central station to use
the SMSC to determine the location of its service vehicles and notify
the closest vehicle of a service request in their area.</p>
</li>
<li>
<p>Telemetry applications. For example, a house-hold meter that transmits
a short message to a utility company’s billing system to automatically
record customer usage.</p>
</li>
<li>
<p>WAP Proxy Server. A WAP Proxy Server acts as the WAP gateway for
wireless internet applications. A WAP Proxy Server may select an SMS or
USSD bearer for sending WDP datagrams to and receiving WDP datagrams
from a mobile station.</p>
</li>
</ul>
</div>`},"2.1":{id:`2.1`,label:`2.1`,title:`SMPP Protocol Definition`,parent:`2`,children:[],html:`<div class="paragraph">
<p>SMPP is based on the exchange of request and response protocol data units (PDUs) between the ESME and the SMSC over an underlying TCP/IP or X.25 network connection. The SMPP protocol defines:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>a set of operations and associated Protocol Data Units (PDUs) for the exchange of short messages between an ESME and an SMSC</p>
</li>
<li>
<p>the data that an ESME application can exchange with an SMSC during SMPP operations.</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="paragraph">
<p>Every SMPP operation must consist of a request PDU and associated
response PDU. The receiving entity must return the associated SMPP
response to an SMPP PDU request.</p>
</div>
<div class="paragraph">
<p>The only exception to this rule is the alert_notification PDU for which there is no response</p>
</div>
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>The exchange of messages between an ESME and SMSC via SMPP may be
categorised under three distinct groups of transactions as follows:</p>
</div>
<div class="olist lowerroman">
<ol class="lowerroman" type="i">
<li>
<p>messages sent from the ESME (Transmitter) to the SMSC</p>
</li>
<li>
<p>messages sent from the SMSC to the ESME (Receiver)</p>
</li>
<li>
<p>messages sent from the ESME (Transceiver) to the SMSC and messages sent from the SMSC to the ESME (Transceiver)</p>
</li>
</ol>
</div>
<div class="paragraph">
<p>The following Figure 2-1 illustrates the above categories, which are
explained in more detail in subsequent sections.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-1-C14oPlgH.png" alt="fig 2 1">
</div>
<div class="title">Figure 2-1: SMPP interface between SMSC and ESME</div>
</div>`},"2.2":{id:`2.2`,label:`2.2`,title:`SMPP Session Description`,parent:`2`,children:[`2.2.1`],html:`<div class="paragraph">
<p>An SMPP session between an SMSC and an ESME is initiated by the ESME
first establishing a network connection with the SMSC and then issuing
an SMPP Bind request to open an SMPP session. An ESME wishing to submit
and receive messages is required to establish two network connections
(TCP/IP or X.25) and two SMPP sessions (Transmitter and Receiver).
Alternatively, in this version of the protocol an ESME may establish an
SMPP Transceiver session over a single network connection.</p>
</div>
<div class="paragraph">
<p>During an SMPP session, an ESME may issue a series of requests to an
SMSC and shall receive the appropriate responses to each request, from
the SMSC. Likewise, the SMSC may issue SMPP requests to the ESME, which
must respond accordingly.</p>
</div>
<div class="paragraph">
<p>The SMPP session may be defined in terms of the following possible
states:</p>
</div>
<div class="dlist">
<dl>
<dt class="hdlist1">OPEN (Connected and Bind Pending)</dt>
<dd>
<p>An ESME has established a network connection to the SMSC but has not yet
issued a Bind request.</p>
</dd>
<dt class="hdlist1">BOUND_TX</dt>
<dd>
<p>A connected ESME has requested to bind as an ESME Transmitter (by
issuing a bind_transmitter PDU) and has received a response from the
SMSC authorising its bind request.</p>
<div class="paragraph">
<p>An ESME bound as a transmitter may send short messages to an SMSC for
onward delivery to a Mobile Station or to another ESME. The ESME may
also replace, query or cancel a previously submitted short message.</p>
</div>
</dd>
<dt class="hdlist1">BOUND_RX</dt>
<dd>
<p>A connected ESME has requested to bind as an ESME Receiver (by issuing a
bind_receiver PDU) and has received a response from the SMSC authorising
its Bind request.</p>
<div class="paragraph">
<p>An ESME bound as a receiver may receive short messages from an SMSC
which may be originated by a mobile station, by another ESME or by the
SMSC itself (for example an SMSC delivery receipt).</p>
</div>
</dd>
<dt class="hdlist1">BOUND_TRX</dt>
<dd>
<p>A connected ESME has requested to bind as an ESME Transceiver (by
issuing a bind_transceiver PDU) and has received a response from the
SMSC authorising its Bind request. An ESME bound as a Transceiver
supports the complete set of operations supported by a Transmitter ESME
and a Receiver ESME.</p>
<div class="paragraph">
<p>Thus an ESME bound as a transceiver may send short messages to an SMSC
for onward delivery to a Mobile Station or to another ESME. The ESME may
also receive short messages from an SMSC which may be originated by a
mobile station, by another ESME or by the SMSC itself (for example an
SMSC delivery receipt).</p>
</div>
</dd>
<dt class="hdlist1">CLOSED (Unbound and Disconnected)</dt>
<dd>
<p>An ESME has unbound from the SMSC and has closed the network connection.
The SMSC may also unbind from the ESME.</p>
</dd>
</dl>
</div>`},"2.2.1":{id:`2.2.1`,label:`2.2.1`,title:`Outbind`,parent:`2.2`,children:[],html:`<div class="paragraph">
<p>The purpose of the outbind operation is to allow the SMSC signal an ESME to originate a bind_receiver request to the SMSC. An example of where such a facility might be applicable would be where the SMSC had outstanding messages for delivery to the ESME.</p>
</div>
<div class="paragraph">
<p>An outbind SMPP session between an SMSC and an ESME can be initiated by the SMSC first establishing a network connection with the ESME.</p>
</div>
<div class="paragraph">
<p>Once a network connection has been established, the SMSC should bind to the ESME by issuing an <code>outbind</code> request. The ESME should respond with a <code>bind_receiver</code> request to which the SMSC will reply with a <code>bind_receiver_resp</code>.</p>
</div>
<div class="paragraph">
<p>If the ESME does not accept the outbind session (e.g. because of an illegal <code>system_id</code> or <code>password</code> etc.) the ESME should disconnect the network connection.</p>
</div>
<div class="paragraph">
<p>Once the SMPP session is established the characteristics of the session are that of a normal SMPP receiver session.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-2-CbfKF4OU.png" alt="fig 2 2">
</div>
<div class="title">Figure 2-2: Sample Outbind Sequence</div>
</div>`},"2.3":{id:`2.3`,label:`2.3`,title:`SMPP PDUs`,parent:`2`,children:[],html:`<div class="paragraph">
<p>The following table lists the SMPP PDU set and the context in which each PDU may be used:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2-1: SMPP PDU Summary List</caption>
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">SMPP PDU Name</th>
<th class="tableblock halign-left valign-top">Required SMPP Session State</th>
<th class="tableblock halign-left valign-top">Issued by ESME</th>
<th class="tableblock halign-left valign-top">Issued by
SMSC</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_transmitter</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_transmitter_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_receiver</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_receiver_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_transceiver</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bind_transceiver_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>outbind</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>OPEN</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>unbind_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_multi</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_multi</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_multi_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>submit_sm_multi_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>data_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliver_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliver_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliver_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deliver_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>query_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>query_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>query_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>query_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>cancel_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>cancel_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>cancel_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>cancel_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>replace_sm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>replace_sm_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enquire_link_resp</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>alert_notification</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>alert_notification</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>No</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>generic_nack</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>generic_nack</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_RX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>generic_nack</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>BOUND_TRX</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code></p></td>
</tr>
</tbody>
</table>`},"2.4":{id:`2.4`,label:`2.4`,title:`SMPP Network Layer Connections`,parent:`2`,children:[],html:`<div class="paragraph">
<p>The underlying transport interface between the SMSC and ESME may be  based on a TCP/IP or X.25 network connection.</p>
</div>
<div class="paragraph">
<p>SMPP is an application layer protocol and is not intended to offer transport functionality. It is therefore assumed that the underlying network connection will provide reliable data transfer from point to point including packet encoding, windowing, flow control and error handling.</p>
</div>
<div class="paragraph">
<p>Thus, at the SMPP level, the ESME and SMSC should treat the network connection as a reliable transport which manages delivery and receipt of SMPP PDUs.</p>
</div>
<div class="paragraph">
<p>The following diagram illustrates a generic SMPP interface implementation between an ESME and SMSC.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-3-CcOFFIEt.png" alt="fig 2 3">
</div>
<div class="title">Figure 2-3: Model of SMPP SMSC-ESME Interface</div>
</div>
<div class="paragraph">
<p>If required, it is expected that the network layer at the sending entity will handle the segmentation of the SMPP PDUs for transmission as a series of fragmented packets over the network connection. Likewise, the network layer of the receiving entity, shall re-assemble a fragmented SMPP PDU before passing the entire SMPP PDU to the SMPP layer.</p>
</div>`},"2.5":{id:`2.5`,label:`2.5`,title:`SMPP messages sent from ESME to SMSC`,parent:`2`,children:[`2.5.1`,`2.5.2`],html:`<div class="paragraph">
<p>An ESME which sends short messages to an SMSC must be connected to the SMSC as an ESME Transmitter or an ESME Transceiver.</p>
</div>
<div class="paragraph">
<p>Examples of SMPP message Protocol Data Units (PDUs) which may be sent from an ESME transmitter to the SMSC include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>submit_sm</code></p>
</li>
<li>
<p><code>data_sm</code></p>
</li>
</ul>
</div>
<div class="paragraph">
<p>In addition to submission of messages to the SMSC, an ESME may perform the following SMPP operations using the message identifier returned by the SMSC in the message acknowledgement:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>query_sm</code> - Query the SMSC for the status of a previously submitted message</p>
</li>
<li>
<p><code>cancel_sm</code> - Cancel delivery of a previously submitted message</p>
</li>
<li>
<p><code>replace_sm</code> - Replace a previously submitted message</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>SMPP PDUs sent to the SMSC by an ESME must, when received, be acknowledged with a PDU response by the SMSC.</p>
</div>
<div class="paragraph">
<p>Refer to Table 2-1 for details on the SMPP operations which may be sent from an ESME to the SMSC.</p>
</div>`},"2.5.1":{id:`2.5.1`,label:`2.5.1`,title:`SMPP Message Response from SMSC to ESME`,parent:`2.5`,children:[],html:`<div class="paragraph">
<p>The SMPP PDU response for a message submission to the SMSC will include a message identifier (which must be a unique handle assigned to that particular message) and a status which informs the ESME whether the submitted message is valid (i.e. accepted by the SMSC for onward delivery) or invalid. In the latter case, the SMSC will return an appropriate error status.</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>submit_sm_resp</code></p>
</li>
<li>
<p><code>data_sm_resp</code></p>
</li>
<li>
<p><code>query_sm_resp</code></p>
</li>
<li>
<p><code>cancel_sm_resp</code></p>
</li>
<li>
<p><code>replace_sm_resp</code></p>
</li>
</ul>
</div>`},"2.5.2":{id:`2.5.2`,label:`2.5.2`,title:`Typical SMPP session sequence - ESME Transmitter`,parent:`2.5`,children:[],html:`<div class="paragraph">
<p>The following diagram illustrates a typical SMPP request/response sequence between an SMSC and an ESME bound as a Transmitter.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-4-LWLPIIQ_.png" alt="fig 2 4">
</div>
<div class="title">Figure 2-4: Typical SMPP request/response sequence for an ESME Transmitter</div>
</div>
<div class="ulist">
<ul>
<li>
<p>The exchange of SMPP request and response PDUs between an ESME Transmitter and SMSC may occur synchronously or asynchronously as shown above. Thus an ESME may, if desired, send multiple requests to the SMSC, without synchronously waiting for the associated response PDUs.</p>
</li>
<li>
<p>A series of successive SMPP requests issued asynchronously by an ESME (as denoted by the number in parentheses in Figure 2-4 above) must be followed shortly after by a series of associated responses from the SMSC.</p>
</li>
<li>
<p>SMPP responses should be returned by the SMSC in the same order in which the original requests were received from the ESME. However this is not mandatory within SMPP and the ESME should be capable of handling responses received out of sequence.</p>
</li>
<li>
<p>The ESME should return SMPP responses to the SMSC in the same order in which the original requests were received. The only relevant PDU response that an ESME Transmitter returns in a transmitter session is an <code>enquire_link_resp</code>.</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="paragraph">
<p>The maximum number of outstanding (i.e. unacknowledged) SMPP operations between an ESME and SMSC and vice versa is not specified explicitly in the SMPP Protocol Specification and will be governed by the SMPP implementation on the SMSC.</p>
</div>
<div class="paragraph">
<p>However, as a guideline it is recommended that no more than 10 (ten) SMPP messages are outstanding at any time.</p>
</div>
</td>
</tr>
</table>
</div>`},"2.6":{id:`2.6`,label:`2.6`,title:`SMPP messages sent from SMSC to ESME`,parent:`2`,children:[`2.6.1`,`2.6.2`],html:`<div class="paragraph">
<p>The SMSC may deliver short messages to an ESME. In this case the ESME must be connected to the SMSC as an ESME Receiver or as an ESME Transceiver.</p>
</div>
<div class="paragraph">
<p>Typical applications in which an ESME would operate as an SMPP Receiver include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>an e-mail gateway accepting messages originated by mobile stations for onward delivery to internet e-mail boxes.</p>
</li>
<li>
<p>The SMSC may also send a &#8216;delivery receipt&#8217; to the ESME which contains a returned delivery status of a previously submitted short message.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Examples of SMPP message Protocol Data Units (PDUs) which may be sent from an SMSC to an ESME receiver include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>deliver_sm</code></p>
</li>
<li>
<p><code>data_sm</code></p>
</li>
</ul>
</div>
<div class="paragraph">
<p>SMPP PDUs delivered to an ESME by the SMSC must be acknowledged with a SMPP PDU response by the ESME when received*.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>the <code>alert_notification</code> PDU.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Refer to Table 2-1 for details on the SMPP operations which may be sent from an SMSC to an ESME.</p>
</div>`},"2.6.1":{id:`2.6.1`,label:`2.6.1`,title:`SMPP Message Response from ESME to SMSC`,parent:`2.6`,children:[],html:`<div class="paragraph">
<p>The SMPP PDU response from an ESME Receiver must preserve the PDU transaction identifier (contained in the sequence_number parameter) sent by the SMSC. The response must also include the command status which informs the SMSC whether the message delivered to the ESME was valid (i.e. accepted by the ESME) or invalid. In the latter case, the ESME should return an appropriate SMPP error status.</p>
</div>
<div class="paragraph">
<p>Examples of SMPP message responses which may be sent from an ESME receiver to the SMSC include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>deliver_sm_resp</code></p>
</li>
<li>
<p><code>data_sm_resp</code></p>
</li>
</ul>
</div>`},"2.6.2":{id:`2.6.2`,label:`2.6.2`,title:`Typical SMPP session sequence - ESME Receiver`,parent:`2.6`,children:[],html:`<div class="paragraph">
<p>The following diagram illustrates a typical SMPP request/response sequence between an SMSC and an ESME bound as a Receiver.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-5-CM2bd-Mg.png" alt="fig 2 5">
</div>
<div class="title">Figure 2-5: Typical SMPP request/response sequence for an ESME Receiver</div>
</div>
<div class="ulist">
<ul>
<li>
<p>The exchange of SMPP request and response PDUs between an SMSC and ESME Receiver may be implemented synchronously or asynchronously as shown above. Thus the SMSC may send multiple deliver_sm requests to the ESME, without synchronously waiting for the associated response PDUs.</p>
</li>
<li>
<p>A series of successive SMPP requests issued asynchronously by an SMSC (as denoted by the number in parentheses) must be followed shortly after by a series of associated responses from the ESME.</p>
</li>
<li>
<p>The ESME should always return SMPP responses to the SMSC in the same order in which the original requests were received. However this is not mandatory within SMPP and the SMSC should be capable of handling responses received out of sequence.</p>
</li>
<li>
<p>SMPP responses should be returned by the SMSC in the same order in which the original requests were received from the ESME. However this is not mandatory within SMPP and the ESME should be capable of handling responses received out of sequence.</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="paragraph">
<p>The maximum number of outstanding (i.e. unacknowledged) SMPP operations between an ESME and SMSC and vice versa is not specified explicitly in the SMPP Protocol Specification and will be governed by the SMPP implementation on the SMSC.</p>
</div>
<div class="paragraph">
<p>However, as a guideline it is recommended that no more than 10 (ten) SMPP messages are outstanding at any time.</p>
</div>
</td>
</tr>
</table>
</div>`},"2.7":{id:`2.7`,label:`2.7`,title:`Duplex message exchange between an SMSC and an ESME`,parent:`2`,children:[`2.7.1`],html:`<div class="paragraph">
<p>The SMSC and ESME may operate a duplex messaging session, i.e. messages are exchanged in both directions. In this case the ESME must be connected to the SMSC as an ESME Transceiver.</p>
</div>
<div class="paragraph">
<p>Typical applications in which an ESME would operate as an SMPP Transceiver include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Two-way message exchange between a mobile station and an ESME, e.g a WAP Proxy/Server. The mobile subscriber initiates an information request to the WAP Proxy Server and the information response is returned via the SMSC to the mobile station.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Examples of SMPP message Protocol Data Units (PDUs) which may be sent on an SMPP Transceiver session include:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>data_sm</code></p>
</li>
<li>
<p><code>submit_sm</code></p>
</li>
<li>
<p><code>deliver_sm</code></p>
</li>
</ul>
</div>
<div class="paragraph">
<p>In addition to submission of messages to the SMSC, an ESME may perform the following SMPP operations using the message identifier returned by the SMSC in the message acknowledgement:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>query_sm</code> - Query the SMSC for the status of a previously submitted
message</p>
</li>
<li>
<p><code>cancel_sm</code> - Cancel delivery of a previously submitted message</p>
</li>
<li>
<p><code>replace_sm</code> - Replace a previously submitted message</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>SMPP PDUs delivered to an ESME by the SMSC (or vice versa) must be acknowledged with a PDU response when received*.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>the <code>alert_notification</code> PDU.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Refer to Table 2-1 for details on the SMPP operations which may be sent on an SMPP Transceiver session.</p>
</div>`},"2.7.1":{id:`2.7.1`,label:`2.7.1`,title:`Typical SMPP session sequence - ESME Transceiver`,parent:`2.7`,children:[],html:`<div class="paragraph">
<p>The following diagram illustrates a typical SMPP request/response sequence between an SMSC and an ESME bound as a Transceiver.</p>
</div>
<div class="imageblock">
<div class="content">
<img src="/utils/assets/fig-2-6-CfVqhmvf.png" alt="fig 2 6">
</div>
<div class="title">Figure 2-6: Typical SMPP request/response sequence for an ESME Transceiver</div>
</div>
<div class="ulist">
<ul>
<li>
<p>The exchange of SMPP request and response PDUs between an SMSC and ESME Transceiver may be implemented synchronously or asynchronously as shown above. Thus the SMSC may send multiple data_sm requests to the ESME, without synchronously waiting for the associated response PDUs.</p>
</li>
<li>
<p>A series of successive SMPP requests issued asynchronously by an SMSC (as denoted by the number in parentheses) must be followed shortly after by a series of associated responses from the ESME. The sequence_number parameter in the SMPP header is used to correlate the SMPP response PDU with the SMPP request PDU.</p>
</li>
<li>
<p>The ESME should always return SMPP PDU responses to the SMSC in the same order in which the original requests were received. However this is not mandatory within SMPP and the SMSC should be capable of handling responses received out of sequence</p>
</li>
<li>
<p>SMPP responses should be returned by the SMSC in the same order in which the original requests were received from the ESME. However this is not mandatory within SMPP and the ESME should be capable of handling responses received out of sequence.</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="paragraph">
<p>The maximum number of outstanding (i.e. unacknowledged) SMPP operations between an ESME and SMSC and vice versa is not specified explicitly in the SMPP Protocol Specification and will be governed by the SMPP implementation on the SMSC.</p>
</div>
<div class="paragraph">
<p>However, as a guideline it is recommended that no more than 10 (ten) SMPP messages are outstanding at any time.</p>
</div>
</td>
</tr>
</table>
</div>`},"2.8":{id:`2.8`,label:`2.8`,title:`SMPP Error Handling`,parent:`2`,children:[],html:`<div class="paragraph">
<p>All SMPP operations consist of a request PDU and associated response PDU, with the exception of the <code>alert_notification</code> PDU (for which there is no SMPP response).</p>
</div>
<div class="paragraph">
<p>In all other cases, the receiving entity must return the associated SMPP response PDU to an SMPP request PDU, indicating that the original PDU has been received at the destination. Until such a response is received by the originator, it must be assumed that the PDU has not been received at the destination.</p>
</div>
<div class="paragraph">
<p>In the event that the original SMPP request PDU is found to contain an error, the receiving entity must return a response with an appropriate error code inserted in the command_status field of the response PDU header (Ref. Section <a href="/utils/smpp-spec/3.2">3.2</a>, &#8220;SMPP PDU Format - Overview&#8221;).</p>
</div>
<div class="paragraph">
<p>If the receiving entity finds an error in the PDU header, it should return a generic_nak PDU to the originator (Ref. Section <a href="/utils/smpp-spec/4.3">4.3</a>,<code>GENERIC_NACK</code> PDU).</p>
</div>`},"2.9":{id:`2.9`,label:`2.9`,title:`SMPP Timers`,parent:`2`,children:[],html:`<div class="paragraph">
<p>To ensure the efficient exchange of SMPP transactions, it is recommended
that each SMPP session be managed using configurable timers on both the
ESME and SMSC communicating SMPP entities as follows:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>An SMPP session initiation timer to ensure that when an ESME initiates
an SMPP session, that this occurs within a specified period after
opening a network connection to the SMSC.</p>
</li>
<li>
<p>An SMPP session timer to enable either the ESME or SMSC request the
SMPP session status of the other communicating SMPP entity via the
enquire_link command.</p>
</li>
<li>
<p>An SMPP inactivity timer which should specify the maximum period after
which time, if no SMPP messages are exchanged, the SMPP session may be
dropped gracefully.</p>
</li>
<li>
<p>An SMPP transaction timer which specifies the time lapse allowed
between an SMPP request and the corresponding SMPP response.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Further details on implementation of SMPP timers are included in Section <a href="/utils/smpp-spec/7.2">7.2</a>, &#8220;Timer Definitions&#8221;.</p>
</div>`},"2.10":{id:`2.10`,label:`2.10`,title:`Message Modes`,parent:`2`,children:[`2.10.1`,`2.10.2`,`2.10.3`],html:`<div class="paragraph">
<p>SMPP offers a Message Mode option which, if supported on the SMSC,
allows an ESME to select the SMSC message delivery mechanism. The
typical delivery mechanisms that may be offered by an SMSC are:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Store and Forward</p>
</li>
<li>
<p>Datagram</p>
</li>
<li>
<p>Transaction mode</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>These Message Modes are described in more detail in the following
sections.</p>
</div>`},"2.10.1":{id:`2.10.1`,label:`2.10.1`,title:`Store and Forward Message Mode`,parent:`2.10`,children:[],html:`<div class="paragraph">
<p>The conventional approach to SMS has been to store the message in a SMSC
storage area (e.g.\xA0message database) before forwarding the message for
delivery to the recipient SME. With this model, the message remains
securely stored until all delivery attempts have been made by the SMSC.
This mode of messaging is commonly referred to as &#8220;store and forward&#8221;.</p>
</div>
<div class="paragraph">
<p>SMPP supports the &#8220;store and forward&#8221; delivery mechanism via the
submit_sm operation, which enables the ESME to send a message to the
SMSC where it is stored until it is successfully delivered or until the
message validity period expires. The store and forward mode is also
supported via the data_sm operation.</p>
</div>
<div class="paragraph">
<p>The &#8220;store and forward&#8221; message mode also facilitates subsequent SMPP
operations on the stored short message such as query_sm, replace_sm and
cancel_sm. The submit_sm PDU also facilitates &#8220;replace-if-present&#8221;
functionality which requires that the original message be stored on the
SMSC.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
To determine the eventual outcome of the SMS delivery, the ESME
must request an SMSC Delivery Receipt in the submit_sm or data_sm
operation.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>The following diagram shows the message flow for a store and forward
message where the ESME is bound both as a Transmitter and as a Receiver.
The ESME has requested an SMSC Delivery Receipt.</p>
</div>
<div class="paragraph">
<div class="title">Figure 2-7: Typical SMPP sequence for a registered store and forward message</div>
<p>image::../figures/fig-2-7.png[Figure 2-7: Typical SMPP sequence for a
registered store and forward message]</p>
</div>
<div class="paragraph">
<p><em>Figure 2-7: Typical SMPP sequence for a registered store and forward
message</em></p>
</div>`},"2.10.2":{id:`2.10.2`,label:`2.10.2`,title:`Datagram Message Mode`,parent:`2.10`,children:[],html:`<div class="paragraph">
<p>The Datagram Message Mode emulates the datagram paradigm used in other
data communication protocols such as UDP datagram packet transfer and
focuses on high message throughput without the associated secure storage
and retry guarantees of Store and Forward Message Mode. In Datagram
Message Mode the message originator (i.e.\xA0the ESME) does not receive any
form of delivery acknowledgement.</p>
</div>
<div class="paragraph">
<p>In Datagram Message Mode, typical SMSC functions such as scheduled
delivery, registered delivery etc. do not apply. Datagram Message Mode
is designed for high throughput applications that may not require the
highly secure delivery functionality offered by the Store and Forward
message mode. It is ideally suited for applications where the data
content is transient in nature, for example, vehicle tracking
applications.</p>
</div>
<div class="paragraph">
<p>SMPP supports datagram mode via the data_sm operation. The esm_class
parameter is used to select Datagram Message Mode. Refer to section <a href="/utils/smpp-spec/5.2.12">5.2.12</a>, &#8220;esm_class&#8221; for details on the esm_class parameter.</p>
</div>
<div class="paragraph">
<p>The datagram mode is also supported in the submit_sm operation to
provide easy evolution for existing SMPP applications.</p>
</div>
<div class="paragraph">
<div class="title">Figure 2-8: Typical SMPP sequence for message delivery in Datagram message mode</div>
<p>image::../figures/fig-2-8.png[Figure 2-8: Typical SMPP sequence for
message delivery in Datagram message mode]</p>
</div>
<div class="paragraph">
<p><em>Figure 2-8: Typical SMPP sequence for message delivery in Datagram
message mode</em></p>
</div>`},"2.10.3":{id:`2.10.3`,label:`2.10.3`,title:`Transaction Message Mode`,parent:`2.10`,children:[],html:`<div class="paragraph">
<p>Transaction Message Mode allows the ESME message originator to receive a
form of delivery acknowledgment (that indicates if the message has been
successfully or unsuccessfully delivered to the destination MS) within
the SMPP response PDU.</p>
</div>
<div class="paragraph">
<p>Transaction Message Mode is designed for applications that involve
real-time messaging where an ESME requires a synchronous end-to-end
delivery outcome, without the need for long term SMSC storage. Such
applications could include for example multicast of dispatch information
to vehicle fleets, etc.</p>
</div>
<div class="paragraph">
<p>SMPP supports Transaction Message Mode via the data_sm operation only.
The esm_class parameter is used to select Transaction Message Mode.
Refer to section <a href="/utils/smpp-spec/5.2.12">5.2.12</a>, for details on the esm_class parameter.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The fundamental difference between the Datagram and Transaction
Message Modes is that in Transaction Message Mode, the ESME receives a
data_sm_resp indicating the end-to-end delivery outcome. In Datagram
Message Mode, the response PDU just indicates that the message has been
accepted by the SMSC over the SMPP connection.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<div class="title">Figure 2-9: Typical SMPP sequence for message delivery in Transaction message mode</div>
<p>image::../figures/fig-2-9.png[Figure 2-9: Typical SMPP sequence for
message delivery in Transaction message mode]</p>
</div>
<div class="paragraph">
<p><em>Figure 2-9: Typical SMPP sequence for message delivery in Transaction
message mode</em></p>
</div>`},"2.11":{id:`2.11`,label:`2.11`,title:`Message Types`,parent:`2`,children:[],html:`<div class="paragraph">
<p>In addition to &#8220;normal&#8221; short messages, special messages can be
transferred between ESME and the SMSC in a submit_sm, deliver_sm or a
data_sm operation. The message type is defined in the esm_class
parameter of the above SMPP operations.</p>
</div>
<div class="paragraph">
<p>The following message types are supported in SMPP:</p>
</div>
<div class="paragraph">
<p><strong>SMSC Delivery Receipt</strong></p>
</div>
<div class="paragraph">
<p>This message type is used to carry an SMSC delivery receipt. The SMSC,
on detecting the final state of a registered message stored in the SMSC,
should generate a receipt message addressed to the originator of the
message. The SMSC Delivery Receipt is carried as the user data payload
in the SMPP deliver_sm or data_sm operation.</p>
</div>
<div class="paragraph">
<p>The following fields are relevant in the deliver_sm and data_sm
operations when used for transmitting delivery receipts.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>source address (i.e.\xA0source_addr_ton, source_addr_npi, source_addr)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The source address will be taken from the destination address of the
original short message which generated the delivery receipt.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>destination address (i.e.\xA0dest_addr_ton, dest_addr_npi,
destination_addr)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The destination address will be taken from the source address of the
original short message which generated the delivery receipt.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>esm_class</p>
</li>
<li>
<p>message_state</p>
</li>
<li>
<p>network_error_code</p>
</li>
<li>
<p>receipted_message_id</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><strong>Intermediate Notification</strong></p>
</div>
<div class="paragraph">
<p>An intermediate notification is a special form of message that the SMSC
may send to an ESME for a mobile terminated message delivery. It
provides an intermediate status of a message delivery attempt.</p>
</div>
<div class="paragraph">
<p>Typical uses are</p>
</div>
<div class="ulist">
<ul>
<li>
<p>to provide a &#8220;memory capacity exceeded&#8221; notification to a Voice Mail
System.</p>
</li>
<li>
<p>to report the outcome of the first delivery attempt that has failed
but the message is still held in the SMSC for further delivery attempts.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Support for Intermediate Notification functionality is specific to the
SMSC implementation and the SMSC Service Provider and is beyond the
scope of this specification.</p>
</div>
<div class="paragraph">
<p><strong>SME Delivery Acknowledgement</strong></p>
</div>
<div class="paragraph">
<p>Despite its name, an SME Delivery Acknowledgement is not an indication
that the short message has arrived at the SME, but rather an indication
from the recipient SME that the user has read the short message.</p>
</div>
<div class="paragraph">
<p>For an MS-based SME, an SME Delivery Acknowledgement is sent when the MS
user or MS application has read the message from the SMS storage unit
(e.g.\xA0SIM card).</p>
</div>
<div class="paragraph">
<p>For a fixed SME (i.e.\xA0ESME) the circumstances in which an SME Delivery
Acknowledgement may be sent are beyond the scope of this specification.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The SME Delivery Acknowledgement function may not be supported on
all network types.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p><strong>SME Manual/User Acknowledgement</strong></p>
</div>
<div class="paragraph">
<p>A Manual/User Acknowledgement is an application generated reply message
sent in response to an application request message. For example, this
message type could contain a selected menu item number from a menu list
sent in an application request message.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The Manual/User Acknowledgement function may not be supported on
all network types.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p><strong>Conversation Abort</strong></p>
</div>
<div class="paragraph">
<p>This message type is unique to Interactive Teleservice defined by the
Korean CDMA carriers organization. It is sent by a MS-based SME to
indicate the unexpected termination of an interactive session. A
Conversation Abort may be carried in a deliver_sm or data_sm PDU.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The Conversation Abort function is not supported on all network
types.
</td>
</tr>
</table>
</div>`},3:{id:`3`,label:`3`,title:`SMPP PDU Type and Format Definitions`,parent:null,children:[`3.1`,`3.2`,`3.3`,`3.4`],html:``},"3.1":{id:`3.1`,label:`3.1`,title:`SMPP PDU - Type Definitions`,parent:`3`,children:[`3.1.1`],html:`<div class="paragraph">
<p>The following SMPP PDU data type definitions are used to define the SMPP
parameters:</p>
</div>
<div class="paragraph">
<p>Integer An unsigned value with the defined number of octets.</p>
</div>
<div class="paragraph">
<p>The octets will always be transmitted MSB first (Big Endian).</p>
</div>
<div class="paragraph">
<p>C-Octet String A series of ASCII characters terminated with the NULL
character.</p>
</div>
<div class="paragraph">
<p>C-Octet String (Decimal) A series of ASCII characters, each character
representing a decimal digit (0 - 9) and terminated with the NULL
character.</p>
</div>
<div class="paragraph">
<p>C-Octet String (Hex) A series of ASCII characters, each character
representing a hexadecimal digit (0 - F) and terminated with the NULL
character.</p>
</div>
<div class="paragraph">
<p>Octet String A series of octets, not necessarily NULL terminated.</p>
</div>
<div class="paragraph">
<p>Notes: (i) Reference made to NULL settings of Octet-String fields
implies that the field consists of a single NULL character, i.e., an
octet encoded with value 0x00 (zero).</p>
</div>
<div class="olist lowerroman">
<ol class="lowerroman" type="i" start="2">
<li>
<p>Where reference is made to NULL settings of Integer fields, this
implies that the field is zero filled.</p>
</li>
<li>
<p>In the case of all C-Octet String formats, the maximum field size is
shown as a combination of string length and the NULL terminator, i.e.,
an 8-character C-Octet String is encoded in 9 octets when the NULL
terminator is included.</p>
</li>
</ol>
</div>`},"3.1.1":{id:`3.1.1`,label:`3.1.1`,title:`SMPP Parameter Field Size Notation`,parent:`3.1`,children:[],html:`<div class="paragraph">
<p>The following notation style is used throughout. Note that some SMPP
strings are optional and others mandatory.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="34%">
<col width="33%">
<col width="33%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description of String type specified</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed size integer field. In this example the integer is of
size 32 bits (4 octets)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var Max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This string is of variable length from 1-15
ASCII characters, followed by an octet containing the NULL terminator.
An empty string is encoded as a single octet containing the NULL
character (0x00).</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed 1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This string has two possible lengths:- 1
octet containing the NULL character or a fixed number of characters
terminated with the NULL character (in this example 16 characters plus
the NULL character).</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var 0 - 254</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Variable size octet string field. In this
example the size of the octet string field can vary from 0 to 254
octets.</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 3-1: C-Octet String Notation</p>
</div>`},"3.2":{id:`3.2`,label:`3.2`,title:`SMPP PDU Format - Overview`,parent:`3`,children:[`3.2.1`,`3.2.2`,`3.2.3`,`3.2.4`],html:`<div class="paragraph">
<p>The general format of an SMPP PDU consists of a PDU header followed by a
PDU body as outlined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">SMPP PDU</th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PDU Header (mandatory)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PDU Body (Optional)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">command id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">command status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PDU Body</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4 octets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length = (Command Length value - 4) octets</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 3-2: SMPP PDU Format Overview</p>
</div>
<div class="paragraph">
<p>The SMPP Header is a mandatory part of every SMPP PDU and must always be
present. The SMPP PDU Body is optional and may not be included with
every SMPP PDU.</p>
</div>
<div class="paragraph">
<p>The format of each SMPP PDU is described in more detail in the following
section <a href="/utils/smpp-spec/4">4</a>. &#8220;SMPP PDU Definition&#8221;.</p>
</div>`},"3.2.1":{id:`3.2.1`,label:`3.2.1`,title:`SMPP PDU Layout`,parent:`3.2`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">SMPP PDU Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The command_length field defines the total
octet length of the SMPP PDU packet including the length field.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The command_id field identifies the particular
SMPP PDU, e.g., submit_sm, query_sm, etc. A unique command identifier is
allocated to each SMPP request PDU in the range: 0x00000000 to
0x000001FFA unique command identifier is also allocated to each SMPP
response PDU in the range: 0x80000000 to 0x800001FF(Note that an SMPP
response command_id is identical to the corresponding request SMPP
command_id, but with bit 31 set). Refer to chapter 5. for details of the
complete SMPP Command ID set.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The command_status field indicates the
success or failure of an SMPP request. It is relevant only in the SMPP
response PDU and it must contain a NULL value in an SMPP request PDU.The
complete list of SMPP Error codes is defined in Chapter 5.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field contains a sequence number
which allows SMPP requests and responses to be associated for
correlation purposes. The use of sequence numbers for message
correlation allows SMPP PDUs to be exchanged asynchronously. Assignment
of the sequence_number is the responsibility of the SMPP PDU originator.
The sequence_number should be increased monotonically for each submitted
SMPP request PDU and must be preserved in the associated SMPP response
PDU.The sequence_number may range from: 0x00000001 to 0x7FFFFFFF.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mandatory Parameters</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">var.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mixed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A list of mandatory parameters
corresponding to that SMPP PDU defined in the command_id field. The
complete list of mandatory parameters is detailed in section <a href="/utils/smpp-spec/4">4</a>. &#8220;SMPP
PDU Definition&#8221; with the description of each SMPP PDU.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optional Parameters</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">var.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mixed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A list of Optional Parameters
corresponding to that SMPP PDU defined in the command_id field and
included as required. The complete list of optional parameters is
detailed in section <a href="/utils/smpp-spec/4">4</a>. &#8220;SMPP PDU Definition&#8221; with the description of
each SMPP PDU.</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 3-3: SMPP PDU Format Description</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
Some SMPP PDUs may only have a Header part only, for example, the
enquire_link PDU.
</td>
</tr>
</table>
</div>`},"3.2.2":{id:`3.2.2`,label:`3.2.2`,title:`SMPP PDU Length`,parent:`3.2`,children:[],html:`<div class="paragraph">
<p>The command_length field at the beginning of the SMPP PDU header,
indicates the total number of octets contained in that SMPP PDU. The
command_length field contains a 4-octet integer transmitted in Big
Endian format.</p>
</div>
<div class="paragraph">
<p>To decode an SMPP PDU, the ESME or SMSC should first read the
command_length field (4 octets) to determine the PDU length. The amount
of remaining data is then determined by subtracting the length of the
command_length field (4 octets) from this total PDU length as provided
by the command_length field value. Thus, extracting a command length of
value N, indicates that N-4 octets are remaining for the given PDU.</p>
</div>
<div class="paragraph">
<p><strong>Example:-</strong></p>
</div>
<div class="paragraph">
<p>The following data-stream example illustrates how the SMPP PDU header is
encoded:</p>
</div>
<div class="paragraph">
<p>00 00 00 2F 00 00 00 02 00 00 00 00 00 00 00 01 53 4D 50 50 33 54 45 53
54 00</p>
</div>
<div class="paragraph">
<p>73 65 63 72 65 74 30 38 00 53 55 42 4D 49 54 31 00 00 01 01 00</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
Values are shown in Hex format.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>The header would be decoded as follows:</p>
</div>
<div class="paragraph">
<p>00 00 00 2F Command Length 0x0000002F</p>
</div>
<div class="paragraph">
<p>00 00 00 02 Command ID 0x00000002 (bind_transmitter)</p>
</div>
<div class="paragraph">
<p>00 00 00 00 Command Status 0x00000000</p>
</div>
<div class="paragraph">
<p>00 00 00 01 Sequence Number 0x00000001</p>
</div>
<div class="paragraph">
<p>The remaining data represents the PDU body (which in this example
relates to the bind_transmitter PDU).</p>
</div>`},"3.2.3":{id:`3.2.3`,label:`3.2.3`,title:`SMPP Message length and extended message length`,parent:`3.2`,children:[],html:`<div class="paragraph">
<p>The length of the short message text (or user data) is defined in the
sm_length field of the submit_sm, submit_multi, deliver_sm and
replace_sm SMPP PDUs.</p>
</div>
<div class="paragraph">
<p>The maximum message length which can be specified in sm_length field
(see section <a href="/utils/smpp-spec/5.2.21">5.2.21</a>) is 254 octets. If an ESME wishes to submit a
message of length greater than 254 octets, the sm_length field must be
set to NULL and the message_payload optional parameter must be populated
with the message length value and user data.</p>
</div>
<div class="paragraph">
<p>SMPP supports extended message lengths in the submit_sm, submit_multi,
data_sm and deliver_sm PDUs.</p>
</div>
<div class="paragraph">
<p>Refer to section <a href="/utils/smpp-spec/3.2.4">3.2.4</a> &#8220;Optional Parameters&#8221; for detail on Optional
Parameters.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The actual short message length which can be transmitted to a MS
may vary according to the underlying network.
</td>
</tr>
</table>
</div>`},"3.2.4":{id:`3.2.4`,label:`3.2.4`,title:`Optional Parameters`,parent:`3.2`,children:[`3.2.4.1`],html:`<div class="paragraph">
<p>Optional Parameters are fields, which may be present in a message.
Optional Parameters provide a mechanism for the future introduction of
new parameters, as and when defined in future versions of the SMPP
protocol.</p>
</div>
<div class="paragraph">
<p>Optional Parameters must always appear at the end of a PDU, in the
&#8220;Optional Parameters&#8221; section of the SMPP PDU. However, they may be
included in any convenient order within the &#8220;Optional Parameters&#8221;
section of the SMPP PDU and need not be encoded in the order presented
in this document.</p>
</div>
<div class="paragraph">
<p>For a particular SMPP PDU, the ESME or SMSC may include some, all or
none of the defined optional parameters as required for the particular
application context. For example a paging system may only need to
include the &#8220;callback number&#8221; related optional parameters in a
submit_sm operation.</p>
</div>`},"3.2.4.1":{id:`3.2.4.1`,label:`3.2.4.1`,title:`Optional Parameter Format`,parent:`3.2.4`,children:[],html:`<div class="paragraph">
<p>All optional parameters have the following general TLV (Tag, Length,
Value) format. The definition of the Tag, Length and Value for each
optional parameter is defined in chapter 5.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Parameter Name</th>
<th class="tableblock halign-left valign-top">Size</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Tag field is used to uniquely identify the
particular optional parameter in question. The optional parameter Tag
field is always 2 octets in length.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Length field indicates the length of the Value
field in octets. Note that this length does not include the length of
the Tag and Length fields. The optional parameter Length field is always
2 octets in length.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">variable</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">variable</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Value field contains the actual data for
the optional parameter in question.</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 3-4: Optional Parameter Format</p>
</div>`},"3.3":{id:`3.3`,label:`3.3`,title:`Guidelines for SMPP Forward Compatibility`,parent:`3`,children:[],html:`<div class="paragraph">
<p>Forward Compatibility procedures allow a functional entity (i.e.\xA0SMSC or
ESME) using one version of the SMPP protocol to easily communicate with
an entity using a later, more enhanced version of the protocol. Hence,
new enhancements to existing SMPP PDUs are implemented using optional
parameters.</p>
</div>
<div class="paragraph">
<p>The following guidelines must be followed in SMPP implementations to
ensure that this process is implemented successfully and consistently:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>If an SMPP entity receives an unrecognized PDU/command, it must return
a generic_nack PDU indicating an invalid command_id in the
command_status field of the header.</p>
</li>
<li>
<p>The SMPP entity receiving a message which includes Optional Parameters
shall first inspect the Tag field of the Operational Parameter, as
follows:</p>
</li>
<li>
<p>If the Optional Parameter Tag is recognized and supported by the
receiving SMPP entity for the particular SMPP operation, the Optional
Parameter shall be processed.</p>
</li>
<li>
<p>If an Optional Parameter Tag is recognized but not expected for the
particular SMPP operation, the optional parameter shall be ignored.</p>
</li>
<li>
<p>If the Optional Parameter Tag is unrecognized or unsupported by the
receiving SMPP entity, that particular Optional Parameter shall be
ignored and the next Optional Parameter in the sequence shall be
processed.</p>
</li>
<li>
<p>An SMPP entity receiving a parameter value defined as &#8220;reserved&#8221;
should use the default value if a &#8220;default&#8221; setting is defined,
otherwise the parameter should be ignored.</p>
</li>
<li>
<p>If the Parameter value is otherwise unrecognized or invalid, the SMPP
entity should return an error indicating the Parameter Value is invalid.</p>
</li>
<li>
<p>An SMPP entity detecting that an Optional Parameter, which is required
in the context of the operation, is not present should return a response
message with an &#8220;Expected Optional Parameter missing&#8221; error.</p>
</li>
<li>
<p>A Variable length field Parameter may have it’s maximum length
definition extended in subsequent versions of the SMPP protocol. An SMPP
entity receiving a variable length Parameter whose length is greater
than the maximum length the entity supports for that Parameter should
reject the Parameter with an error indicating &#8220;invalid parameter
length&#8221;.</p>
</li>
</ul>
</div>`},"3.4":{id:`3.4`,label:`3.4`,title:`Guidelines for SMPP Backward Compatibility`,parent:`3`,children:[],html:`<div class="paragraph">
<p>Backward Compatibility procedures allow a functional entity using one
version of the SMPP protocol to communicate with an entity using an
older version of the protocol.</p>
</div>
<div class="paragraph">
<p>The following guidelines must be followed in SMPP implementations to
ensure that this process is implemented successfully and consistently:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Existing SMPP PDUs must not be removed from the protocol.</p>
</li>
<li>
<p>The effect of receiving any existing message in a new modified format
must be same as that in previous versions. Thus the addition of new
parameters or parameter values is purely additive.</p>
</li>
<li>
<p>Optional parameters shall not become mandatory parameters.</p>
</li>
<li>
<p>Mandatory parameters shall not become optional parameters.</p>
</li>
<li>
<p>Additional mandatory parameters shall not be added to an existing SMPP
PDU.</p>
</li>
<li>
<p>Existing mandatory parameters shall not be removed from an existing
SMPP PDU.</p>
</li>
<li>
<p>The meaning of any existing parameter value shall not be changed in
the new version of the protocol.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>As the concept of Optional Parameters was introduced in this version of
the protocol, the following special guidelines are defined:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>An SMSC that implements SMPP v3.4 or a later version of this protocol
must not send optional parameters to an ESME that implements an earlier
SMPP version (e.g.\xA0v3.3). An SMSC shall determine the SMPP version
supported by an ESME during the bind operation. An ESME supporting SMPP
v3.3 or earlier will set the interface_version parameter in the bind
operation to a value less than 0x34.</p>
</li>
<li>
<p>An SMSC supporting v3.4 or later should return the SMPP version it
supports in the sc_interface_version parameter of the bind response PDU.
If a bind response does not contain the sc_interface_version parameter,
then the ESME should assume that the SMSC does not support the use of
optional parameters.</p>
</li>
<li>
<p>An ESME that implements SMPP v3.4 or a later version of this protocol
must not send optional parameters to an SMSC that implements an earlier
version of this protocol. The ESME shall determine the SMSC version
support from the SMPP bind response PDU.</p>
</li>
<li>
<p>An SMSC that implements SMPP v3.4 or later must not generate message
IDs greater than 8 octets when communicating with an ESME that supports
SMPP v3.3 or earlier.</p>
</li>
</ul>
</div>`},4:{id:`4`,label:`4`,title:`SMPP PDU Definition`,parent:null,children:[`4.1`,`4.2`,`4.3`,`4.4`,`4.5`,`4.6`,`4.7`,`4.8`,`4.9`,`4.10`,`4.11`,`4.12`],html:``},"4.1":{id:`4.1`,label:`4.1`,title:`"BIND" Operation`,parent:`4`,children:[`4.1.1`,`4.1.2`,`4.1.3`,`4.1.4`,`4.1.5`,`4.1.6`,`4.1.7`],html:`<div class="paragraph">
<p>The purpose of the SMPP bind operation is to register an instance of an
ESME with the SMSC system and request an SMPP session over this network
connection for the submission or delivery of messages. Thus, the Bind
operation may be viewed as a form of SMSC login request to authenticate
the ESME entity wishing to establish a connection.</p>
</div>
<div class="paragraph">
<p>As described previously, an ESME may bind to the SMSC as either a
Transmitter (called ESME Transmitter), a Receiver (called ESME Receiver)
or a Transceiver (called ESME Transceiver). There are three SMPP bind
PDUs to support the various modes of operation, namely bind_transmitter,
bind_transceiver and bind_receiver. The command_id field setting
specifies which PDU is being used.</p>
</div>
<div class="paragraph">
<p>An ESME may bind as both an SMPP Transmitter and Receiver using separate
bind_transmitter and bind_receiver operations (having first established
two separate network connections). Alternatively an ESME can also bind
as a Transceiver having first established a single network connection.</p>
</div>
<div class="paragraph">
<p>If an SMSC does not support the bind_transmitter and bind_receiver
operations then it should return a response message with an &#8220;Invalid
Command ID&#8221; error and the ESME should reattempt to bind using the
bind_transceiver operation. Similarly if an SMSC does not support the
bind_transceiver command then it should return a response message with
an &#8220;Invalid Command ID&#8221; error and the ESME should reattempt to bind
using the bind_transmitter or bind_receiver operations or both
bind_transmitter and bind_receiver operations as appropriate.</p>
</div>
<div class="paragraph">
<p><strong>ESME Transmitter</strong></p>
</div>
<div class="paragraph">
<p>An ESME bound as a Transmitter is authorised to send short messages to
the SMSC and to receive the corresponding SMPP responses from the SMSC.</p>
</div>
<div class="paragraph">
<p>An ESME indicates its desire not to receive (mobile) originated messages
from other SME’s (e.g.\xA0mobile stations) by binding as a Transmitter.</p>
</div>
<div class="paragraph">
<p>Refer to section <a href="/utils/smpp-spec/2.3">2.3</a> for a summary list of the SMPP PDUs available to an
ESME Transmitter.</p>
</div>
<div class="paragraph">
<p><strong>ESME Receiver</strong></p>
</div>
<div class="paragraph">
<p>An ESME bound as a Receiver is authorised to receive short messages from
the SMSC and to return the corresponding SMPP message responses to the
SMSC.</p>
</div>
<div class="paragraph">
<p>Refer to section <a href="/utils/smpp-spec/2.3">2.3</a> for a summary list of the SMPP PDUs available to an
ESME Receiver.</p>
</div>
<div class="paragraph">
<p><strong>ESME Transceiver</strong></p>
</div>
<div class="paragraph">
<p>An ESME bound as a Transceiver is allowed to send messages to the SMSC
and receive messages from the SMSC over a single SMPP session.</p>
</div>
<div class="paragraph">
<p>Refer to section <a href="/utils/smpp-spec/2.3">2.3</a> for a summary list of the SMPP PDUs available to an
ESME Transceiver.</p>
</div>`},"4.1.1":{id:`4.1.1`,label:`4.1.1`,title:`"BIND_TRANSMITTER" Syntax`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP bind_transmitter PDU is defined in the following
table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the
bind_transmitter PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_transmitter
request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used in bind_transmitter PDU. Must be
set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_numberᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated bind_transmitter_resp PDU will echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_idᵇ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the ESME system
requesting to bind as a transmitter with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">passwordᶜ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 9</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The password may be used by the
SMSC to authenticate the ESME requesting to bind.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.2">5.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_typeᵈ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 13</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the type of ESME
system requesting to bind as a transmitter with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.3">5.2.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the version of the SMPP
protocol supported by the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.4">5.2.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates Type of Number of the ESME address. If
not known set to NULL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for ESME address. If not
known set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address_range</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 41</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ESME address. If not
known set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.7">5.2.7</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-1: SMPP bind_transmitter PDU</p>
</div>
<div class="paragraph">
<p>ᵃ There is no specific requirement on how the sequence_number should be
set. However, it is recommended that the sequence number be a
monotonically increasing number.</p>
</div>
<div class="paragraph">
<p>ᵇ The recommended use of system_id is to identify the binding entity,
e.g., &#8220;InternetGW&#8221; in the case of an Internet Gateway or &#8216;VMS&#8217; for a
Voice Mail System.</p>
</div>
<div class="paragraph">
<p>ᶜ The password is used for authentication to secure SMSC access. The
ESME may set the password to NULL to gain insecure access (if allowed by
SMSC administration).</p>
</div>
<div class="paragraph">
<p>ᵈ The system_type (optional) may be used to categorise the system, e.g.,
&#8220;EMAIL&#8221;, &#8220;WWW&#8221;, etc.</p>
</div>`},"4.1.2":{id:`4.1.2`,label:`4.1.2`,title:`"BIND_TRANSMITTER_RESP" Syntax`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The SMPP bind_transmitter_resp PDU is used to reply to a
bind_transmitter request. The format of the SMPP bind_transmitter_resp
PDU is defined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the
bind_transmitter_resp PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_transmitter_resp.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates status (success or error code) of
original bind_transmitter request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
bind_transmitter request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC identifier. Identifies the
SMSC to the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p><strong>OPTIONAL PARAMETERS for BIND_TRANSMITTER_RESP</strong></p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sc_interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMPP version supported by SMSC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.25">5.3.2.25</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-2: bind_transmitter_resp PDU</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The body portion of the SMPP bind_transmitter_resp PDU is not
returned if the command_status field contains a non-zero value; i.e., if
there is an error in the original bind_transmitter request, the SMSC
system_id is not returned.
</td>
</tr>
</table>
</div>`},"4.1.3":{id:`4.1.3`,label:`4.1.3`,title:`"BIND_RECEIVER" Syntax`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP bind_receiver PDU is defined in the following
table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU in
octets.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_receiver request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used in bind_receiver PDU. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_numberᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated bind_receiver_resp PDU will echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_idᵇ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the ESME system
requesting to bind as a receiver with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">passwordᶜ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 9</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The password may be used by the
SMSC for security reasons to authenticate the ESME requesting to bind.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.2">5.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_typeᵈ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 13</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the type of ESME
system requesting to bind as a receiver with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.3">5.2.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the version of the SMPP
protocol supported by the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.4">5.2.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_tonᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number (TON) for ESME address(es) served
via this SMPP receiver session. Set to NULL if not known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_npiᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator (NPI) for ESME
address(es) served via this SMPP receiver session. Set to NULL if not
known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address_rangeᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 41</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A single ESME address or a
range of ESME addresses served via this SMPP receiver session. The
parameter value is represented in UNIX regular expression format (see
Appendix A). Set to NULL if not known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.7">5.2.7</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-3: SMPP bind_receiver PDU</p>
</div>
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p>There is no specific requirement on how the sequence_number should be
set. However, it is recommended that the sequence number be a
monotonically increasing number.</p>
</li>
<li>
<p>The recommended use of system_id is to identify the binding entity,
e.g., &#8220;InternetGW&#8221; in the case of an Internet Gateway or &#8216;VMS&#8217; for a
Voice Mail System.</p>
</li>
<li>
<p>The password is used for authentication to secure SMSC access. The
ESME may set it to NULL to gain insecure access (if allowed by SMSC
administration).</p>
</li>
<li>
<p>The system_type (optional) may be used to categorise the system, e.g.,
&#8220;EMAIL&#8221;, &#8220;WWW&#8221;, etc.</p>
</li>
<li>
<p>The addr_ton, addr_npi and addr_range parameters may be used by the
ESME to provide an identification of the SME address(es) that the ESME
serves.</p>
</li>
</ol>
</div>`},"4.1.4":{id:`4.1.4`,label:`4.1.4`,title:`"BIND_RECEIVER_RESP"`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP bind_receiver_resp PDU is defined in the
following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_receiver_resp.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates status (success or error code) of
original bind_receiver request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
bind_receiver request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC identifier. Identifies the
SMSC to the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p><strong>OPTIONAL PARAMETERS for BIND_RECEIVER_RESP</strong></p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sc_interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMPP version supported by SMSC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.25">5.3.2.25</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-4: bind_receiver_resp PDU</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The bind_receiver_resp PDU Body is not returned if the
command_status field contains a non-zero value, i.e., if there is an
error in the original bind_receiver request, the SMSC system_id is not
returned.
</td>
</tr>
</table>
</div>`},"4.1.5":{id:`4.1.5`,label:`4.1.5`,title:`"BIND_TRANSCEIVER" Syntax`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP bind_transceiver PDU is defined in the following
table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_transceiver
request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used in bind_transceiver PDU. Set to
NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_numberᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated bind_transceiver_resp PDU will echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_idᵇ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the ESME system
requesting to bind as a transceiver with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">passwordᶜ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 9</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The password may be used by the
SMSC to authenticate the ESME requesting to bind.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.2">5.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_typeᵈ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 13</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the type of ESME
system requesting to bind as a transceiver with the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.3">5.2.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the version of the SMPP
protocol supported by the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.4">5.2.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_tonᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number (TON) for ESME address(es) served
via this SMPP transceiver session. Set to NULL (Unknown) if not known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">addr_npiᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator (NPI) for ESME
address(es) served via this SMPP transceiver session. Set to NULL
(Unknown) if not known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address_rangeᵉ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 41</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A single ESME address or a
range of ESME addresses served via this SMPP transceiver session. This
field may be used by the SMSC for authentication, verification or
routing purposes. Set to NULL if not known.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.7">5.2.7</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-5: SMPP bind_transceiver PDU</p>
</div>
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p>There is no specific requirement on how the sequence_number should be
set. However, it is recommended that the sequence number be a
monotonically increasing number.</p>
</li>
<li>
<p>The recommended use of system_id is to identify the binding entity,
e.g., &#8220;InternetGW&#8221; in the case of an Internet Gateway or &#8216;VMS&#8217; for a
Voice Mail System.</p>
</li>
<li>
<p>The password is used for authentication to secure SMSC access. The
ESME may set it to NULL to gain insecure access (if allowed by SMSC
administration).</p>
</li>
<li>
<p>The system_type (optional) may be used to categorise the system, e.g.,
&#8220;EMAIL&#8221;, &#8220;WWW&#8221;, etc.</p>
</li>
<li>
<p>The use of the parameters addr_ton, addr_npi and addr_range is SMSC
implementation specific. By specifying these fields in the
bind_transceiver operation, the ESME is providing the SMSC with the SME
address(es) that it serves.</p>
</li>
</ol>
</div>`},"4.1.6":{id:`4.1.6`,label:`4.1.6`,title:`"BIND_TRANSCEIVER_RESP"`,parent:`4.1`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP bind_transceiver_resp PDU is defined in the
following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to bind_transceiver_resp.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates status (success or error code) of
original bind_transceiver request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
bind_transceiver request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC identifier. Identifies the
SMSC to the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p><strong>OPTIONAL PARAMETERS for BIND_RECEIVER_RESP</strong></p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sc_interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMPP version supported by SMSC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.25">5.3.2.25</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-6: bind_transceiver_resp PDU</p>
</div>`},"4.1.7":{id:`4.1.7`,label:`4.1.7`,title:`"OUTBIND" Operation.`,parent:`4.1`,children:[`4.1.7.1`],html:`<div class="paragraph">
<p>This operation is used by the SMSC to signal an ESME to originate a
bind_receiver request to the SMSC.</p>
</div>`},"4.1.7.1":{id:`4.1.7.1`,label:`4.1.7.1`,title:`"OUTBIND" Syntax`,parent:`4.1.7`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP outbind PDU is defined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to outbind.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used in outbind PDU. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">system_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 16</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC identifier. Identifies the
SMSC to the ESME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.1">5.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">passwordᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 9</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The password may be used by the
ESME for security reasons to authenticate the SMSC originating the
outbind.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.2">5.2.2</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>ᵃ The password is used for authentication to secure ESME access. The
SMSC may set it to NULL to gain insecure access (if allowed by ESME
administration).</p>
</div>`},"4.2":{id:`4.2`,label:`4.2`,title:`"UNBIND" Operation`,parent:`4`,children:[`4.2.1`,`4.2.2`],html:`<div class="paragraph">
<p>The purpose of the SMPP unbind operation is to deregister an instance of
an ESME from the SMSC and inform the SMSC that the ESME no longer wishes
to use this network connection for the submission or delivery of
messages.</p>
</div>
<div class="paragraph">
<p>Thus, the unbind operation may be viewed as a form of SMSC logoff
request to close the current SMPP session.</p>
</div>`},"4.2.1":{id:`4.2.1`,label:`4.2.1`,title:`"UNBIND"`,parent:`4.2`,children:[],html:`<div class="paragraph">
<p>The format of the SMPP unbind PDU is defined in the following table. The
command_id field must include the Command ID value corresponding to the
unbind operation.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to unbind request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated unbind_resp PDU will echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-7: SMPP unbind PDU format</p>
</div>`},"4.2.2":{id:`4.2.2`,label:`4.2.2`,title:`"UNBIND_RESP"`,parent:`4.2`,children:[],html:`<div class="paragraph">
<p>The SMPP unbind_resp PDU is used to reply to an unbind request. It
comprises the SMPP message header only.</p>
</div>
<div class="paragraph">
<p>The format of the SMPP unbind_resp PDU is defined in the following
table. The command_id field must include the Command ID value
corresponding to the unbind_resp operation.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to unbind_resp PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of original unbind
request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original unbind
request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-8: SMPP unbind_resp PDU format</p>
</div>`},"4.3":{id:`4.3`,label:`4.3`,title:`"GENERIC_NACK" PDU`,parent:`4`,children:[`4.3.1`],html:`<div class="paragraph">
<p>This is a generic negative acknowledgement to an SMPP PDU submitted with
an invalid message header. A generic_nack response is returned in the
following cases:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Invalid command_length</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>If the receiving SMPP entity, on decoding an SMPP PDU, detects an
invalid command_length (either too short or too long), it should assume
that the data is corrupt. In such cases a generic_nack PDU must be
returned to the message originator.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Unknown command_id</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>If an unknown or invalid command_id is received, a generic_nack PDU must
also be returned to the originator.</p>
</div>`},"4.3.1":{id:`4.3.1`,label:`4.3.1`,title:`"GENERIC_NACK" Syntax`,parent:`4.3`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP generic_nack PDU. It comprises the
SMPP message header only.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the overall length of the PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value corresponding to generic_nack PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error code corresponding to reason for
sending the generic_nack.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original PDU or
to NULL if the original PDU cannot be decoded.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-9: SMPP generic_nack PDU format</p>
</div>`},"4.4":{id:`4.4`,label:`4.4`,title:`"SUBMIT_SM" Operation`,parent:`4`,children:[`4.4.1`,`4.4.2`],html:`<div class="paragraph">
<p>This operation is used by an ESME to submit a short message to the SMSC
for onward transmission to a specified short message entity (SME). The
submit_sm PDU does not support the transaction message mode.</p>
</div>`},"4.4.1":{id:`4.4.1`,label:`4.4.1`,title:`"SUBMIT_SM" Syntax`,parent:`4.4`,children:[`4.4.1.1`,`4.4.1.2`],html:`<div class="paragraph">
<p>The format of the SMPP submit_sm PDU is defined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a Unique sequence number. The
associated submit_sm_resp PDU will echo this sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">service_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The service_type parameter
can be used to indicate the SMS Application service associated with the
message. Specifying the service_type allows the ESME to • avail of
enhanced messaging services such as &#8220;replace by service&#8221; type • to
control the teleservice used on the air interface. Set to NULL for
default SMSC settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.11">5.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for source address. If not
known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for source
address. If not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of SME which
originated this message. If not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination address of
this short message. For mobile terminated messages, this is the
directory number of the recipient MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esm_class</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates Message Mode &amp; Message Type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.12">5.2.12</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">protocol_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol Identifier. Network specific field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.13">5.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Designates the priority level of the
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.14">5.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schedule_delivery_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The short message is
to be scheduled by the SMSC for delivery. Set to NULL for immediate
message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.15">5.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">validity_period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The validity period of this
message. Set to NULL to request the SMSC default validity period.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.16">5.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">registered_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicator to signify if an SMSC
delivery receipt or an SME acknowledgement is required.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.17">5.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_if_present_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flag indicating if submitted
message should replace an existing message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.18">5.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_coding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the encoding scheme of the short
message user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.19">5.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_default_msg_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the short message to send from
a list of pre-defined (&#8216;canned&#8217;) short messages stored on the SMSC. If
not using an SMSC canned message, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.20">5.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length in octets of the short_message user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.21">5.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">short_message</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 0-254</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Up to 254 octets of short
message user data. The exact physical limit for short_message size may
vary according to the underlying network. Applications which need to
send messages longer than 254 octets should use the message_payload
parameter. In this case the sm_length field should be set to zero. NOTE:
The short message data should be inserted in either the short_message or
message_payload fields. Both fields must not be used simultaneously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.22">5.2.22</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-10: submit_sm PDU</p>
</div>
<div class="paragraph">
<p>OPTIONAL PARAMETERS for SUBMIT_SM</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME assigned message reference number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.17">5.3.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated with
the source address of the message. This parameter should be present for
WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.20">5.3.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device
which created the user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.2">5.3.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated
with the destination address of the message. This parameter should be
present for WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.21">5.3.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device for
which the user data is intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.1">5.3.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The reference number for a particular
concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.22">5.3.2.22</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total-segments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the total number of short messages
within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.23">5.3.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the sequence number of a particular
short message fragment within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.24">5.3.2.24</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">more_messages_to_send</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that there are more messages to
follow for the destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.34">5.3.2.34</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">defines the type of payload (e.g.\xA0WDP, WCMP, etc.).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.10">5.3.2.10</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains the extended short message user data. Up
to 64K octets can be transmitted. NOTE: The short message data should be
inserted in either the short_message or message_payload fields. Both
fields should not be used simultaneously. The sm_length field should be
set to zero if using the message_payload parameter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.32">5.3.2.32</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the level of privacy associated with
the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.14">5.3.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A callback number associated with the short message.
This parameter can be included a number of times for multiple callback
addresses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.36">5.3.2.36</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_pres_ind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the callback number presentation
and screening. If this parameter is present and there are multiple
instances of the callback_num parameter then this parameter must occur
an equal number of instances and the order of occurrence determines the
particular callback_num_pres_ind which corresponds to a particular
callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.37">5.3.2.37</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_atag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associates a displayable alphanumeric tag with
the callback number. If this parameter is present and there are multiple
instances of the callback_num parameter then this parameter must occur
an equal number of instances and the order of occurrence determines the
particular callback_num_atag which corresponds to a particular
callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.38">5.3.2.38</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message originator.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.15">5.3.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.16">5.3.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_response_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A user response code. The actual response
codes are implementation specific.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.18">5.3.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">display_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Provides the receiving MS with a display time
associated with the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.26">5.3.2.26</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sms_signal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the alerting mechanism when the message is
received by an MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.40">5.3.2.40</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_validity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates validity information for this message to
the recipient MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.27">5.3.2.27</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_msg_wait_facilities</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter controls the indication and
specifies the message type (of the message associated with the MWI) at
the mobile station.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.13">5.3.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">number_of_messages</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the number of messages stored in a
mail box</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.39">5.3.2.39</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_on_msg_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request an MS alert signal be invoked on
message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.41">5.3.2.41</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the language of an alphanumeric text
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.19">5.3.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_reply_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The MS user’s reply method to an SMS delivery
message received from the network is indicated and controlled by this
parameter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.42">5.3.2.42</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_session_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session control information for Interactive
Teleservice.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.43">5.3.2.43</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ussd_service_op</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter is used to identify the required
USSD Service type when interfacing to a USSD system.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.44">5.3.2.44</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-10: submit_sm PDU</p>
</div>`},"4.4.1.1":{id:`4.4.1.1`,label:`4.4.1.1`,title:`Source and Destination Addressing`,parent:`4.4.1`,children:[],html:`<div class="paragraph">
<p>The submit_sm PDU includes provision for both &#8216;source address&#8217; and
&#8216;destination address&#8217;. The &#8216;source address&#8217; is comprised of the
source_addr_ton, source_addr_npi and source_addr fields and \`destination
address' is comprised of the dest_addr_ton, dest_addr_npi and
destination_addr fields.</p>
</div>
<div class="paragraph">
<p>An ESME Transmitter may enter NULL values in the &#8216;source address&#8217;
fields. In this event, the SMSC may then substitute a default address
for that particular ESME. This feature is designed for interfaces that
are not normally familiar with the notion of a source address for a
short message, e.g., paging systems, voice mail system.</p>
</div>`},"4.4.1.2":{id:`4.4.1.2`,label:`4.4.1.2`,title:`Message Replace operation in "SUBMIT_SM"`,parent:`4.4.1`,children:[],html:`<div class="paragraph">
<p>Though SMPP offers a dedicated replace_sm operation, the submit_sm
operation also facilitates replacement of a short message which has been
previously submitted but has not yet been delivered to the designated
destination.</p>
</div>
<div class="paragraph">
<p>The replace function can be activated in the submit_sm PDU by setting
the replace_if_present_flag to 1 (one).</p>
</div>
<div class="paragraph">
<p>Alternatively, an SMSC administrator may define a specific service_type
to provide &#8216;replace-if-present&#8217; functionality. In this case, the replace
function can be activated in the submit_sm PDU by setting the
service_type field to the defined value.</p>
</div>
<div class="paragraph">
<p>For both methods of replacing a message using the submit_sm operation,
the data contained in the short message found in the SMSC, whose source
and destination addresses and service_type match those addresses
specified in the latest submit_sm operation, will be replaced with the
text contained in the short_message field of that latest submit_sm
operation.</p>
</div>
<div class="paragraph">
<p><strong>NOTE:</strong></p>
</div>
<div class="paragraph">
<p>If the submit_sm PDU is used to replace an as yet undelivered message in
the SMSC, and a matching message is not found in the SMSC, a new short
message will be submitted to the SMSC.</p>
</div>
<div class="paragraph">
<p>If a matching message is not found when using the replace_sm operation,
the replace_sm operation will not result in a new message being
submitted to the SMSC - an SMPP error will be returned to the ESME in
the replace_sm_resp PDU.</p>
</div>`},"4.4.2":{id:`4.4.2`,label:`4.4.2`,title:`"SUBMIT_SM_RESP"`,parent:`4.4`,children:[],html:`<div class="paragraph">
<p>This is the response to the submit_sm PDU and has the following format:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of submit_sm request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
submit_sm PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 9 33 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field contains the
SMSC message ID of the submitted message. It may be used at a later
stage to query the status of a message, cancel or replace the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-11: submit_sm_resp PDU</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The submit_sm_resp PDU Body is not returned if the command_status
field contains a non-zero value.
</td>
</tr>
</table>
</div>`},"4.5":{id:`4.5`,label:`4.5`,title:`"SUBMIT_MULTI" Operation`,parent:`4`,children:[`4.5.1`,`4.5.2`],html:`<div class="paragraph">
<p>The submit_multi operation may be used to submit an SMPP message for
delivery to multiple recipients or to one or more Distribution Lists.
The submit_multi PDU does not support the transaction message mode.</p>
</div>`},"4.5.1":{id:`4.5.1`,label:`4.5.1`,title:`"SUBMIT_MULTI" Syntax`,parent:`4.5`,children:[`4.5.1.1`,`4.5.1.2`],html:`<div class="paragraph">
<p>Following is the format of the SMPP submit_multi PDU. The command_id
field contains the command identifier code for submit_multi.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_multi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated submit_multi_resp PDU will echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">service_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var max 6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The service_type parameter can
be used to indicate the SMS Application service associated with the
message. Specifying the service_type allows the ESME to • avail of
enhanced messaging services such as replace by service type • to control
the teleservice used on the air interface. Set to NULL for default SMSC
settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.11">5.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for source address. If not
known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for source. If
not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of SME which
originated this message. If not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">number_of_dests</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number of destination addresses -
indicates the number of dest_address structures that are to follow. A
maximum of 254 destination addresses are allowed. NOTE: Set to 1 when
submitting to one SME Address OR when submitting to one Distribution
List.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.24">5.2.24</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_address(es)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var.n[2-24]See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains one or more
(number_of_dests) SME addresses or/and Distribution List names.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Table
4-13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esm_class</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates Message Mode &amp; Message Type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.12">5.2.12</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">protocol_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol Identifier. Network specific field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.13">5.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Designates the priority level of the
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.14">5.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schedule_delivery_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The short message is
to be scheduled by the SMSC for delivery. Set to NULL for immediate
message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.15">5.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">validity_period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The validity period of this
message. Set to NULL to request the SMSC default validity period.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.16">5.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">registered_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicator to signify if an SMSC
delivery receipt or an SME acknowledgement is required.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.17">5.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_if_present_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved. Must be set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.18">5.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_coding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the encoding scheme of the short
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.19">5.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_default_msg_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the short message to send from
a list of predefined (&#8220;canned&#8221;) short messages stored on the SMSC. If
not using an SMSC predefined message, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.20">5.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length in octets of the short_message user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.21">5.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">short_message</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 0-254</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Up to 254 octets of short
message user data. The exact physical limit for short_message size may
vary according to the underlying network. Applications which need to
send messages longer than 254 octets should use the message_payload
parameter. In this case the sm_length parameter should be set to zero.
NOTE: The short message data should be inserted in either the
short_message or message_payload parameters. Both parameters must not be
used simultaneously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.22">5.2.22</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-12: submit_multi PDU</p>
</div>
<div class="paragraph">
<p>OPTIONAL PARAMETERS for SUBMIT_MULTI</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME assigned message reference number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.17">5.3.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated with
the source address of the message. This parameter should be present for
WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.20">5.3.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device
which created the user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.2">5.3.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated
with the destination address of the message. This parameter should be
present for WAP applications</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.21">5.3.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device for
which the user data is intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.1">5.3.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The reference number for a particular
concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.22">5.3.2.22</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total-segments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the total number of short messages
within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.23">5.3.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the sequence number of a particular
short message fragment within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.24">5.3.2.24</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the type of payload (e.g.\xA0WDP, WCMP, etc.)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.10">5.3.2.10</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains the extended short message user data. Up
to 64K octets can be transmitted. NOTE: The short message data should be
inserted in either the short_message or message_payload fields. Both
fields should not be used simultaneously. The sm_length field should be
set to zero if using the message_payload parameter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.32">5.3.2.32</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the level of privacy associated with
the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.14">5.3.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A callback number associated with the short message.
This parameter can be included a number of times for multiple callback
addresses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.36">5.3.2.36</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_pres_ind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifies the presentation and screening
associated with the callback number. If this parameter is present and
there are multiple instances of the callback_num parameter then this
parameter must occur an equal number of instances and the order of
occurrence determines the particular callback_num_pres_ind which
corresponds to a particular callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.37">5.3.2.37</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_atag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associates a displayable alphanumeric tag with
the callback number. If this parameter is present and there are multiple
instances of the callback_num parameter then this parameter must occur
an equal number of instances and the order of occurrence determines the
particular callback_num_atag which corresponds to a particular
callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.38">5.3.2.38</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message originator.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.15">5.3.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.16">5.3.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">display_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Provides the receiving MS based SME with a display
time associated with the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.26">5.3.2.26</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sms_signal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the alerting mechanism when the message is
received by an MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.40">5.3.2.40</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_validity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates validity information for this message to
the recipient MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.27">5.3.2.27</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_msg_wait_facilities</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter controls the indication and
specifies the message type (of the message associated with the MWI) at
the mobile station.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.13">5.3.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_on_msg_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests an MS alert signal be invoked on
message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.41">5.3.2.41</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the language of an alphanumeric text
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.19">5.3.2.19</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-12: submit_multi PDU (Continued)</p>
</div>`},"4.5.1.1":{id:`4.5.1.1`,label:`4.5.1.1`,title:`Destination Address definition`,parent:`4.5.1`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flag which will identify whether destination
address is a Distribution List name or SME address.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.25">5.2.25</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SME Address or Distribution List Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Depending on
dest_flag this could be an SME Address or a Distribution List Name.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Table 4-14&amp; Table 4-15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for destination
SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max. 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination Address for
this short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-13: dest_address</p>
</div>`},"4.5.1.2":{id:`4.5.1.2`,label:`4.5.1.2`,title:`Distribution List (DL) definition`,parent:`4.5.1`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dl_name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max. 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name of Distribution List.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.27">5.2.27</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-15: DL Name</p>
</div>`},"4.5.2":{id:`4.5.2`,label:`4.5.2`,title:`"SUBMIT_MULTI_RESP" Syntax`,parent:`4.5`,children:[`4.5.2.1`],html:`<div class="paragraph">
<p>The following is the format of the SMPP submit_multi_resp PDU. The
command_id field contains the command identifier code for
submit_multi_resp.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_multi_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outcome of submit_multi request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
submit_multi PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The SMSC message ID of the
submitted message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">no_unsuccess</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The number of messages to destination SME
addresses that were unsuccessfully submitted to the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.26">5.2.26</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">unsuccess_sme(s)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. n[7-27] See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See Ref.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains one or more
(no_unsuccess) SME address(es) or/and Distribution List names to which
submission was unsuccessful.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Table 4-17</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-16: submit_multi_resp PDU</p>
</div>`},"4.5.2.1":{id:`4.5.2.1`,label:`4.5.2.1`,title:`Unsuccessful deliveries`,parent:`4.5.2`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of number for destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for destination SME</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max. 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination Address of
destination SME</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">error_status_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the success or failure of the
submit_multi request to this SME address.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-17: Unsuccess_smes</p>
</div>`},"4.6":{id:`4.6`,label:`4.6`,title:`"DELIVER_SM" Operation`,parent:`4`,children:[`4.6.1`,`4.6.2`],html:`<div class="paragraph">
<p>The deliver_sm is issued by the SMSC to send a message to an ESME. Using
this command, the SMSC may route a short message to the ESME for
delivery.</p>
</div>
<div class="paragraph">
<p>In addition the SMSC uses the deliver_sm operation to transfer the
following types of short messages to the ESME:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>SMSC Delivery Receipt. A delivery receipt relating to a message which
had been previously submitted with the submit_sm operation and the ESME
had requested a delivery receipt via the registered_delivery parameter.
The delivery receipt data relating to the original short message will be
included in the short_message field of the deliver_sm. (Reference
Appendix B for an example Delivery Receipt format.)</p>
</li>
<li>
<p>SME Delivery Acknowledgement. The user data of the SME delivery
acknowledgement is included in the short_message field of the deliver_sm</p>
</li>
<li>
<p>SME Manual/User Acknowledgement. The user data of the SME delivery
acknowledgement is included in the short_message field of the deliver_sm</p>
</li>
<li>
<p>Intermediate Notification.</p>
</li>
</ul>
</div>`},"4.6.1":{id:`4.6.1`,label:`4.6.1`,title:`"DELIVER_SM" Syntax`,parent:`4.6`,children:[],html:`<div class="paragraph">
<p>The deliver_sm PDU has the same format as the submit_sm PDU. For this
reason, some fields are unused.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deliver_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unused. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated deliver_sm_resp PDU should echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">service_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var max 6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The service_type parameter can
be used to indicate the SMS Application service associated with the
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.11">5.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for source address. If not
known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for source. If
not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of SME which
originated this message. If not known, set to NULL (Unknown).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of number of destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator of destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination address of
destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esm_class</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates Message Type and enhanced network
services.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.12">5.2.12</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">protocol_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol Identifier. Network Specific Field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.13">5.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Designates the priority level of the
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.14">5.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schedule_delivery_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field is unused for
deliver_sm. It must be set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.15">5.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">validity_period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field is unused for deliver_sm
It must be set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.16">5.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">registered_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates if an ESME acknowledgement
is required.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.17">5.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_if_present_flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used in deliver_sm. It must be
set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.18">5.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_coding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the encoding scheme of the short
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.19">5.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_default_msg_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unused in deliver_sm. It must be set to
NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.20">5.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of short message user data in octets.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.21">5.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">short_message</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 0-254</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Up to 254 octets of short
message user data. When sending messages longer than 254 octets the
message_payload parameter should be used and the sm_length parameter
should be set to zero. NOTE: The message data should be inserted in
either the short_message or the message_payload parameters. Both
parameters must not be used simultaneously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.22">5.2.22</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-18: deliver_sm PDU</p>
</div>
<div class="paragraph">
<p>OPTIONAL PARAMETERS for DELIVER_SM</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A reference assigned by the originating
SME to the message. In the case that the deliver_sm is carrying an SMSC
delivery receipt, an SME delivery acknowledgement or an SME user
acknowledgement (as indicated in the esm_class field), the
user_message_reference parameter is set to the message reference of the
original message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.17">5.3.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated with
the source address of the message. The parameter should be present for
WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.20">5.3.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated
with the destination address of the message. The parameter should be
present for WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.21">5.3.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The reference number for a particular
concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.22">5.3.2.22</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total_segments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the total number of short messages
within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.23">5.3.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the sequence number of a particular
short message fragment within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.24">5.3.2.24</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_response_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A user response code. The actual response
codes are SMS application specific.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.18">5.3.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates a level of privacy associated with
the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.14">5.3.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the type of payload (e.g.\xA0WDP, WCMP, etc.)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.10">5.3.2.10</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains the extended short message user data. Up
to 64K octets can be transmitted. NOTE: The short message data should be
inserted in either the short_message or message_payload fields. Both
fields should not be used simultaneously. The sm_length field should be
set to zero if using the message_payload parameter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.32">5.3.2.32</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A callback number associated with the short message.
This parameter can be included a number of times for multiple call back
addresses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.36">5.3.2.36</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message originator.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.15">5.3.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.16">5.3.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the language of an alphanumeric text
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.19">5.3.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_session_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session control information for Interactive
Teleservice.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.43">5.3.2.43</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">network_error_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Network Error Code. May be present for
Intermediate Notifications and SMSC Delivery Receipts</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.31">5.3.2.31</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_state</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message State. Should be present for SMSC Delivery
Receipts and Intermediate Notifications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.35">5.3.2.35</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receipted_message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC message ID of receipted message Should
be present for SMSC Delivery Receipts and Intermediate Notifications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.12">5.3.2.12</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-18: deliver_sm PDU</p>
</div>`},"4.6.2":{id:`4.6.2`,label:`4.6.2`,title:`"DELIVER_SM_RESP" Syntax`,parent:`4.6`,children:[],html:`<div class="paragraph">
<p>The following is the format of the SMPP deliver_sm_resp PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deliver_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of deliver_sm request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of deliver_sm PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field is unused and is set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-19: deliver_sm_resp PDU</p>
</div>`},"4.7":{id:`4.7`,label:`4.7`,title:`"DATA_SM" Operation`,parent:`4`,children:[`4.7.1`,`4.7.2`],html:`<div class="paragraph">
<p>This command is used to transfer data between the SMSC and the ESME. It
may be used by both the ESME and SMSC.</p>
</div>
<div class="paragraph">
<p>This command is an alternative to the submit_sm and deliver_sm commands.
It is introduced as a new command to be used by interactive applications
such as those provided via a WAP framework.</p>
</div>
<div class="paragraph">
<p>The ESME may use this command to request the SMSC to transfer a message
to an MS. The SMSC may also use this command to transfer an MS
originated message to an ESME.</p>
</div>
<div class="paragraph">
<p>In addition, the data_sm operation can be used to transfer the following
types of special messages to the ESME:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>SMSC Delivery Receipt.</p>
</li>
<li>
<p>SME Delivery Acknowledgement. The user data of the SME delivery
acknowledgement is included in the short_message field of the data_sm</p>
</li>
<li>
<p>SME Manual/User Acknowledgement. The user data of the SME delivery
acknowledgement is included in the short_message field of the data_sm</p>
</li>
<li>
<p>Intermediate Notification.</p>
</li>
</ul>
</div>`},"4.7.1":{id:`4.7.1`,label:`4.7.1`,title:`"DATA_SM" Syntax`,parent:`4.7`,children:[],html:`<div class="paragraph">
<p>The following is the format of the SMPP data_sm PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated data_sm_resp PDU will echo the same sequence number. This
parameter is used to facilitate transaction windowing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">service_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The service_type parameter
can be used to indicate the SMS Application service associated with the
message. Specifying the service_type allows the ESME/SMSC to • to
indicate the teleservice used on the air interface.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.11">5.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for source address. If not
known, set to &#8220;Unknown&#8221; (0x00).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for source
address. If not known, set to &#8220;Unknown&#8221; (0x00).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of SME which
originated this message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number for destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var.max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination address of
this short message. For mobile terminated messages, this is the
directory number of the recipient MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esm_class</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates Message Mode and Message Type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.12">5.2.12</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">registered_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicator for requesting a SMSC
delivery receipt or an SME acknowledgement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.17">5.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_coding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the encoding scheme of the payload
data</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.19">5.2.19</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-20: data_sm PDU</p>
</div>
<div class="paragraph">
<p>OPTIONAL PARAMETERS for DATA_SM</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated with
the source address of the message. This parameter should be present for
WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.20">5.3.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device
which created the user data.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.2">5.3.2.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_network_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The correct network associated with the
originating device.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.4">5.3.2.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_bearer_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The correct bearer type for the delivering the
user data to the destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.6">5.3.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_telematics_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The telematics identifier associated with
the source.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.8">5.3.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the application port number associated
with the destination address of the message. This parameter should be
present for WAP applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.21">5.3.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subcomponent in the destination device for
which the user data is intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.1">5.3.2.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_network_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The correct network for the destination device.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.3">5.3.2.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_bearer_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The correct bearer type for the delivering the
user data to the destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.5">5.3.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_telematics_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The telematics identifier associated with the
destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.7">5.3.2.7</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The reference number for a particular
concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.22">5.3.2.22</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total_segments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the total number of short messages
within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.23">5.3.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the sequence number of a particular
short message fragment within the concatenated short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.24">5.3.2.24</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">more_messages_to_send</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that there are more messages to
follow for the destination SME.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.34">5.3.2.34</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">qos_time_to_live</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time to live as a relative time in seconds from
submission.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.9">5.3.2.9</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Defines the type of payload (e.g.\xA0WDP, WCMP, etc.).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.10">5.3.2.10</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contains the message user data. Up to 64K octets
can be transmitted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.32">5.3.2.32</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">set_dpf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicator for setting Delivery Pending Flag on delivery
failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.29">5.3.2.29</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receipted_message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC message ID of message being receipted.
Should be present for SMSC Delivery Receipts and Intermediate
Notifications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.12">5.3.2.12</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_state</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message State. Should be present for SMSC Delivery
Receipts and Intermediate Notifications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.35">5.3.2.35</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">network_error_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Network error code. May be present for SMSC
Delivery Receipts and Intermediate Notifications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.31">5.3.2.31</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME assigned message reference number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.17">5.3.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates a level of privacy associated with
the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.14">5.3.2.14</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A callback number associated with the short message.
This parameter can be included a number of times for multiple call back
addresses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.36">5.3.2.36</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_pres_ind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter identifies the presentation
and screening associated with the callback number. If this parameter is
present and there are multiple instances of the callback_num parameter
then this parameter must occur an equal number of instances and the
order of occurrence determines the particular callback_num_pres_ind
which corresponds to a particular callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.37">5.3.2.37</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_atag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter associates a displayable
alphanumeric tag with the callback number. If this parameter is present
and there are multiple instances of the callback_num parameter then this
parameter must occur an equal number of instances and the order of
occurrence determines the particular callback_num_atag which corresponds
to a particular callback_num.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.38">5.3.2.38</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message originator.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.15">5.3.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The subaddress of the message destination.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.16">5.3.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_response_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A user response code. The actual response
codes are implementation specific.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.18">5.3.2.18</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">display_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Provides the receiving MS based SME with a display
time associated with the message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.26">5.3.2.26</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sms_signal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the alerting mechanism when the message is
received by an MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.40">5.3.2.40</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_validity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates validity information for this message to
the recipient MS.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.27">5.3.2.27</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_msg_wait_facilities</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter controls the indication and
specifies the message type (of the message associated with the MWI) at
the mobile station.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.13">5.3.2.13</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">number_of_messages</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the number of messages stored in a
mail box (e.g.\xA0voice mail box).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.39">5.3.2.39</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_on_msg_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests an MS alert signal be invoked on
message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.41">5.3.2.41</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates the language of an alphanumeric text
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.19">5.3.2.19</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_reply_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The MS user’s reply method to an SMS delivery
message received from the network is indicated and controlled by this
parameter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.42">5.3.2.42</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_session_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session control information for Interactive
Teleservice.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.43">5.3.2.43</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-20: data_sm PDU</p>
</div>`},"4.7.2":{id:`4.7.2`,label:`4.7.2`,title:`"DATA_SM_RESP" Syntax`,parent:`4.7`,children:[],html:`<div class="paragraph">
<p>The following is the format of the SMPP data_sm_resp PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of data_sm request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original data_sm
PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field contains the SMSC
assigned message ID of the short message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p><strong>OPTIONAL PARAMETERS for DATA_SM_RESP</strong></p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">delivery_failure_reasonᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Include to indicate reason for delivery
failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.33">5.3.2.33</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">network_error_codeᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error code specific to a wireless network.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.31">5.3.2.31</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">additional_status_info_text</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASCII text giving a description of
the meaning of the response</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.11">5.3.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dpf_resultᵃ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates whether the Delivery Pending Flag was set.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.28">5.3.2.28</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-21: data_sm_resp PDU</p>
</div>
<div class="paragraph">
<p>note</p>
</div>
<div class="paragraph">
<p>ᵃ These parameters are only relevant for transaction message mode.</p>
</div>`},"4.8":{id:`4.8`,label:`4.8`,title:`"QUERY_SM" Operation`,parent:`4`,children:[`4.8.1`,`4.8.2`],html:`<div class="paragraph">
<p>This command is issued by the ESME to query the status of a previously
submitted short message.</p>
</div>
<div class="paragraph">
<p>The matching mechanism is based on the SMSC assigned message_id and
source address. Where the original submit_sm, data_sm or submit_multi
&#8216;source address&#8217; was defaulted to NULL, then the source address in the
query_sm command should also be set to NULL.</p>
</div>`},"4.8.1":{id:`4.8.1`,label:`4.8.1`,title:`"QUERY_SM" Syntax`,parent:`4.8`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP query_sm PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">query_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated query_sm_resp PDU should echo the same sequence number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. Max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message ID of the message
whose state is to be queried. This must be the SMSC assigned Message ID
allocated to the original short message when submitted to the SMSC by
the submit_sm, data_sm or submit_multi command, and returned in the
response PDU by the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number of message originator. This
is used for verification purposes, and must match that supplied in the
original request PDU (e.g.\xA0submit_sm). If not known, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Identity of message
originator. This is used for verification purposes, and must match that
supplied in the original request PDU (e.g.\xA0submit_sm). If not known, set
to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. Max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of message
originator. This is used for verification purposes, and must match that
supplied in the original request PDU (e.g.\xA0submit_sm). If not known, set
to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-22: query_sm PDU</p>
</div>`},"4.8.2":{id:`4.8.2`,label:`4.8.2`,title:`"QUERY_SM_RESP" Syntax`,parent:`4.8`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP query_sm_resp PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">query_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of query_sm request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of original
query_sm PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC Message ID of the message
whose state is being queried.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">final_date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date and time when the queried
message reached a final state. For messages which have not yet reached a
final state this field will contain a single NULL octet.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/7.1.1">7.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_state</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Specifies the status of the queried short
message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.28">5.2.28</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">error_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where appropriate this holds a network error
code defining the reason for failure of message delivery.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/6.1">6.1</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-23: query_sm_resp PDU</p>
</div>`},"4.9":{id:`4.9`,label:`4.9`,title:`"CANCEL_SM" Operation`,parent:`4`,children:[`4.9.1`,`4.9.2`],html:`<div class="paragraph">
<p>This command is issued by the ESME to cancel one or more previously
submitted short messages that are still pending delivery. The command
may specify a particular message to cancel, or all messages for a
particular source, destination and service_type are to be cancelled.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>If the message_id is set to the ID of a previously submitted message,
then provided the source address supplied by the ESME matches that of
the stored message, that message will be cancelled.</p>
</li>
<li>
<p>If the message_id is NULL, all outstanding undelivered messages with
matching source and destination addresses given in the PDU are
cancelled. If provided, service_type is included in this matching.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Where the original submit_sm, data_sm or submit_multi &#8216;source address&#8217;
was defaulted to NULL, then the source address in the cancel_sm command
should also be NULL.</p>
</div>`},"4.9.1":{id:`4.9.1`,label:`4.9.1`,title:`"CANCEL_SM" Syntax`,parent:`4.9`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP cancel_sm PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cancel_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated cancel_sm_resp PDU should echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">service_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to indicate SMS
Application service, if cancellation of a group of application service
messages is desired. Otherwise set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.11">5.2.11</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message ID of the message to
be cancelled. This must be the SMSC assigned Message ID of the original
message. Set to NULL if cancelling a group of messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number of message originator. This
is used for verification purposes, and must match that supplied in the
original message submission request PDU. If not known, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Identity of message
originator. This is used for verification purposes, and must match that
supplied in the original message submission request PDU. If not known,
set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source address of message(s)
to be cancelled. This is used for verification purposes, and must match
that supplied in the original message submission request PDU(s).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of number of destination SME address of
the message(s) to be cancelled. This is used for verification purposes,
and must match that supplied in the original message submission request
PDU (e.g.\xA0submit_sm). May be set to NULL when the message_id is
provided.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator of destination SME
address of the message(s)) to be cancelled. This is used for
verification purposes, and must match that supplied in the original
message submission request PDU. May be set to NULL when the message_id
is provided.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination address of
message(s) to be cancelled. This is used for verification purposes, and
must match that supplied in the original message submission request PDU.
May be set to NULL when the message_id is provided.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.9">5.2.9</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-24: cancel_sm PDU</p>
</div>`},"4.9.2":{id:`4.9.2`,label:`4.9.2`,title:`"CANCEL_SM_RESP" Syntax`,parent:`4.9`,children:[],html:`<div class="paragraph">
<p>The cancel_sm_resp PDU is used to reply to a cancel_sm request. It
comprises the SMPP message header only.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cancel_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of cancel_sm request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to sequence number of cancel_sm PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-25: cancel_sm_resp PDU</p>
</div>`},"4.10":{id:`4.10`,label:`4.10`,title:`"REPLACE_SM" Operation`,parent:`4`,children:[`4.10.1`,`4.10.2`],html:`<div class="paragraph">
<p>This command is issued by the ESME to replace a previously submitted
short message that is still pending delivery. The matching mechanism is
based on the message_id and source address of the original message.</p>
</div>
<div class="paragraph">
<p>Where the original submit_sm &#8216;source address&#8217; was defaulted to NULL,
then the source address in the replace_sm command should also be NULL</p>
</div>`},"4.10.1":{id:`4.10.1`,label:`4.10.1`,title:`"REPLACE_SM" Syntax`,parent:`4.10`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP replace_sm PDU. The command_id field
contains the command identifier code for replace_sm.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated replace_sm_resp PDU should echo the same sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC message ID of the message
to be replaced. This must be the message ID allocated to the original
short message when submitted to the SMSC by the submit_sm command, and
returned in the submit_sm_resp message by the SMSC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.23">5.2.23</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of Number of mesage originator. This
is used for verification purposes, and must match that supplied in the
corresponding submit_sm request. If not known, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Identity of message
originator. This is used for verification purposes, and must match that
supplied in the corresponding submit_sm request. If not known set to
NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 1-21</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Originating address of the
short message to be replaced. This is used for verification purposes,
and must match that supplied in the corresponding submit_sm request.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schedule_delivery_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New scheduled delivery
time for the short message. Set to NULL, if updating of the original
scheduled delivery time is not desired.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.15">5.2.15</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">validity_period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 or 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New expiration time for the
short message. Set to NULL, if updating of the original expiration time
is not required.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.16">5.2.16</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">registered_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New registered delivery parameter
setting.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.17">5.2.17</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_default_msg_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New pre-defined (canned) message
identifier.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.20">5.2.20</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sm_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of new short message in octets.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.21">5.2.21</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">short_message</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. 0-254</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">New short message to replace
existing message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.22">5.2.22</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-26: replace_sm PDU</p>
</div>`},"4.10.2":{id:`4.10.2`,label:`4.10.2`,title:`"REPLACE_SM_RESP" Syntax`,parent:`4.10`,children:[],html:`<div class="paragraph">
<p>The replace_sm_resp PDU is used to reply to a replace_sm request. It
comprises the SMPP message header only.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates outcome of replace_sm request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expected to be the same sequence number of
original replace_sm PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-27: replace_sm_resp PDU</p>
</div>`},"4.11":{id:`4.11`,label:`4.11`,title:`"ENQUIRE_LINK" Operation`,parent:`4`,children:[`4.11.1`,`4.11.2`],html:`<div class="paragraph">
<p>This message can be sent by either the ESME or SMSC and is used to
provide a confidence-check of the communication path between an ESME and
an SMSC. On receipt of this request the receiving party should respond
with an enquire_link_resp, thus verifying that the application level
connection between the SMSC and the ESME is functioning. The ESME may
also respond by sending any valid SMPP primitive.</p>
</div>`},"4.11.1":{id:`4.11.1`,label:`4.11.1`,title:`"ENQUIRE_LINK" Syntax`,parent:`4.11`,children:[],html:`<div class="paragraph">
<p>The enquire_link PDU comprises the SMPP message header only.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">enquire_link</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number. The
associated enquire_link_resp PDU should echo the same sequence number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-28: enquire_link PDU</p>
</div>`},"4.11.2":{id:`4.11.2`,label:`4.11.2`,title:`"ENQUIRE_LINK_RESP" Syntax`,parent:`4.11`,children:[],html:`<div class="paragraph">
<p>The enquire_link_resp PDU is used to reply to an enquire_link request.
It comprises the SMPP message header only.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">enquire_link_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to ESME_ROK (Success)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to the same sequence number of
original enquire_link PDU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-29: enquire_link_resp PDU</p>
</div>`},"4.12":{id:`4.12`,label:`4.12`,title:`"ALERT_NOTIFICATION" Operation`,parent:`4`,children:[`4.12.1`],html:`<div class="paragraph">
<p>This message is sent by the SMSC to the ESME, when the SMSC has detected
that a particular mobile subscriber has become available and a delivery
pending flag had been set for that subscriber from a previous data_sm
operation.</p>
</div>
<div class="paragraph">
<p>It may be used for example to trigger a data content &#8216;Push&#8217; to the
subscriber from a WAP Proxy Server.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
There is no alert_notification_resp PDU.
</td>
</tr>
</table>
</div>`},"4.12.1":{id:`4.12.1`,label:`4.12.1`,title:`"ALERT_NOTIFICATION" Syntax`,parent:`4.12`,children:[],html:`<div class="paragraph">
<p>Following is the format of the SMPP alert_notification PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
<col width="20%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to overall length of PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.1">5.1.1</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_notification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.2">5.1.2</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">command_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not used. Set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.3">5.1.3</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sequence_number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to a unique sequence number.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.1.4">5.1.4</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of number for the MS which has become
available. If not known, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for the MS which
has become available. If not known, set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of MS which has
become available.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.8">5.2.8</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esme_addr_ton</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type of number for destination address which
requested an alert on a particular MS becoming available. If not known,
set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.5">5.2.5</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esme_addr_npi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Numbering Plan Indicator for ESME which
requested an alert on a particular MS becoming available. If not known,
set to NULL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.6">5.2.6</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">esme_addr</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var. max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address of ESME which requested
an alert on a particular MS becoming available.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.2.10">5.2.10</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p><strong>OPTIONAL PARAMETERS for ALERT_NOTIFICATION</strong></p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Optional Parameter Name</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Ref.</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_availability_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The status of the mobile station.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="/utils/smpp-spec/5.3.2.30">5.3.2.30</a></p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 4-30: alert_notification PDU</p>
</div>`},5:{id:`5`,label:`5`,title:`SMPP Parameter Definition`,parent:null,children:[`5.1`,`5.2`,`5.3`],html:`<div class="paragraph">
<p>This section describes the parameters which can be specified in an SMPP command.</p>
</div>`},"5.1":{id:`5.1`,label:`5.1`,title:`Command Header Parameters`,parent:`5`,children:[`5.1.1`,`5.1.2`,`5.1.3`,`5.1.4`],html:``},"5.1.1":{id:`5.1.1`,label:`5.1.1`,title:`command_length`,parent:`5.1`,children:[],html:`<div class="paragraph">
<p>The command_length parameter indicates the length in octets of the SMPP
message. The SMPP message header (including the command_length field
itself), the mandatory parameters and the optional parameters are all
considered.</p>
</div>`},"5.1.2":{id:`5.1.2`,label:`5.1.2`,title:`command_id`,parent:`5.1`,children:[`5.1.2.1`],html:`<div class="paragraph">
<p>The command_id field identifies the type of message the SMPP PDU
represents, for example, submit_sm, query_sm etc.</p>
</div>
<div class="paragraph">
<p>A command identifier is allocated to each SMPP request primitive. For
reserved range value settings refer to Table 5-1:.</p>
</div>
<div class="paragraph">
<p>A response command identifier is allocated to each response primitive.
For reserved range value settings refer to Table 5-1: (In general a
response command identifier is identical to the corresponding request
command identifier, but with bit 31 set).</p>
</div>`},"5.1.2.1":{id:`5.1.2.1`,label:`5.1.2.1`,title:`SMPP Command set`,parent:`5.1.2`,children:[],html:`<div class="paragraph">
<p>The complete set of SMPP Command IDs and their associated values are
defined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Command ID</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">generic_nack</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_receiver</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000001</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_receiver_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000001</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_transmitter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000002</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_transmitter_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000002</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">query_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000003</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">query_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000003</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000004</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000004</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">deliver_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000005</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">deliver_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000005</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">unbind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000006</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">unbind_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000006</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000007</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replace_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000007</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cancel_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000008</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">cancel_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000008</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_transceiver</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">bind_transceiver_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000A0x8000000A</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">outbind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000B</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000C - 0x000000140x8000000B - 0x80000014</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enquire_link</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000015</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enquire_link_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000015</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000016 - 0x000000200x80000016 - 0x80000020</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_multi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000021</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_multi_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000021</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000022 - 0x000000FF0x80000022 - 0x800000FF</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000001010x80000101</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_notification</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000102</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000102</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_sm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000103</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">data_sm_resp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x80000103</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMPP extension</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000104 - 0x0000FFFF0x80000104 -
0x8000FFFF</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00010000 - 0x000101FF0x80010000 - 0x800101FF</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMSC Vendor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00010200 - 0x000102FF0x80010200 -
0x800102FF</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00010300 - 0xFFFFFFFFF</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-1: SMPP Command ID Values</p>
</div>`},"5.1.3":{id:`5.1.3`,label:`5.1.3`,title:`command_status`,parent:`5.1`,children:[],html:`<div class="paragraph">
<p>The command_status field of an SMPP message response indicates the
success or failure of an SMPP request. It is relevant only in the SMPP
response message and should be set to NULL in SMPP request messages.</p>
</div>
<div class="paragraph">
<p>The SMPP Error status codes are returned by the SMSC in the
command_status field of the SMPP message header and in the
error_status_code field of a submit_multi_resp message.</p>
</div>
<div class="paragraph">
<p>The complete set of SMPP Error Codes and their associated values are
defined in the following table.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="34%">
<col width="33%">
<col width="33%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Error Code</th>
<th class="tableblock halign-left valign-top">Value</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_ROK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">No Error</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVMSGLEN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000001</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message Length is invalid</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVCMDLEN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000002</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Command Length is invalid</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVCMDID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000003</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Command ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVBNDSTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000004</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Incorrect BIND Status for given command</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RALYBND</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000005</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME Already in Bound State</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVPRTFLG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000006</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Priority Flag</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVREGDLVFLG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000007</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Registered Delivery Flag</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RSYSERR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000008</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">System Error</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000009</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSRCADR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Source Address</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDSTADR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000B</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Dest Addr</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVMSGID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000C</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message ID is invalid</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RBINDFAIL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bind Failed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVPASWD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000E</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Password</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSYSID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0000000F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid System ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000010</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RCANCELFAIL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000011</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel SM Failed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000012</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RREPLACEFAIL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000013</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Replace SM Failed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RMSGQFUL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000014</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message Queue Full</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSERTYP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000015</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Service Type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000016-0x00000032</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVNUMDESTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000033</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid number of destinations</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDLNAME</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000034</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Distribution List name</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000035-0x0000003F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDESTFLAG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000040</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Destination flag is invalid
(submit_multi)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000041</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSUBREP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000042</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid &#8216;submit with replace&#8217; request
(i.e.\xA0submit_sm with replace_if_present_flag set)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVESMCLASS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000043</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid esm_class field data</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RCNTSUBDL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000044</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cannot Submit to Distribution List</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RSUBMITFAIL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000045</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit_sm or submit_multi failed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000046-0x00000047</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSRCTON</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000048</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Source address TON</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSRCNPI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000049</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Source address NPI</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDSTTON</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000050</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Destination address TON</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDSTNPI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000051</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Destination address NPI</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000052</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSYSTYP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000053</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid system_type field</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVREPFLAG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000054</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid replace_if_present flag</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVNUMMSGS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000055</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid number of messages</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000056-0x00000057</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RTHROTTLED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000058</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Throttling error (ESME has exceeded
allowed message limits)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000059-0x00000060</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVSCHED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000061</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Scheduled Delivery Time</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVEXPIRY</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000062</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid message validity period (Expiry
time)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVDFTMSGID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000063</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Predefined Message Invalid or Not Found</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RX_T_APPN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000064</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME Receiver Temporary App Error Code</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RX_P_APPN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000065</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME Receiver Permanent App Error Code</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RX_R_APPN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000066</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME Receiver Reject Message Error Code</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RQUERYFAIL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000067</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">query_sm request failed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000068 - 0x000000BF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVOPTPARSTREAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error in the optional part of the
PDU Body.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_ROPTPARNOTALLWD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optional Parameter not allowed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVPARLEN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Parameter Length.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RMISSINGOPTPARAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expected Optional Parameter missing</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RINVOPTPARAMVAL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Invalid Optional Parameter Value</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000C5 - 0x000000FD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RDELIVERYFAILURE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000FE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delivery Failure (used for
data_sm_resp)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ESME_RUNKNOWNERR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000000FF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unknown Error</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMPP extension</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000100-0x000003FF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMPP
extension</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMSC vendor specific errors</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000400-0x000004FF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved for SMSC vendor specific errors</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00000500-0xFFFFFFFFF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reserved</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-2: SMPP Error Codes</p>
</div>`},"5.1.4":{id:`5.1.4`,label:`5.1.4`,title:`sequence_number`,parent:`5.1`,children:[],html:`<div class="paragraph">
<p>A sequence number allows a response PDU to be correlated with a request
PDU.</p>
</div>
<div class="paragraph">
<p>The associated SMPP response PDU must preserve this field.</p>
</div>
<div class="paragraph">
<p>The allowed sequence_number range is from 0x00000001 to 0x7FFFFFFF.</p>
</div>`},"5.2":{id:`5.2`,label:`5.2`,title:`Mandatory SMPP Parameters`,parent:`5`,children:`5.2.1,5.2.2,5.2.3,5.2.4,5.2.5,5.2.6,5.2.7,5.2.8,5.2.9,5.2.10,5.2.11,5.2.12,5.2.13,5.2.14,5.2.15,5.2.16,5.2.17,5.2.18,5.2.19,5.2.20,5.2.21,5.2.22,5.2.23,5.2.24,5.2.25,5.2.26,5.2.27,5.2.28`.split(`,`),html:``},"5.2.1":{id:`5.2.1`,label:`5.2.1`,title:`system_id`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The system_id parameter is used to identify an ESME or an SMSC at bind
time. An ESME system_id identifies the ESME or ESME agent to the SMSC.
The SMSC system_id provides an identification of the SMSC to the ESME.</p>
</div>`},"5.2.2":{id:`5.2.2`,label:`5.2.2`,title:`password`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The password parameter is used by the SMSC to authenticate the identity
of the binding ESME. The Service Provider may require ESME’s to provide
a password when binding to the SMSC. This password is normally issued by
the SMSC system administrator.</p>
</div>
<div class="paragraph">
<p>The password parameter may also be used by the ESME to authenticate the
identity of the binding SMSC (e.g.\xA0in the case of the outbind
operation).</p>
</div>`},"5.2.3":{id:`5.2.3`,label:`5.2.3`,title:`system_type`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The system_type parameter is used to categorize the type of ESME that is
binding to the SMSC. Examples include &#8220;VMS&#8221; (voice mail system) and
&#8220;OTA&#8221; (over-the-air activation system).</p>
</div>
<div class="paragraph">
<p>Specification of the system_type is optional - some SMSC’s may not
require ESME’s to provide this detail. In this case, the ESME can set
the system_type to NULL.</p>
</div>`},"5.2.4":{id:`5.2.4`,label:`5.2.4`,title:`interface_version`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>This parameter is used to indicate the version of the SMPP protocol. The
following interface version values are defined:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Interface Version</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that the EMSE supports version 3.3 or earlier of the SMPP
protocol.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00-0x33</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that the ESME is supporting SMPP version 3.4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x34</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All other values reserved</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>`},"5.2.5":{id:`5.2.5`,label:`5.2.5`,title:`addr_ton, source_addr_ton, dest_addr_ton, esme_addr_ton`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>These fields define the Type of Number (TON) to be used in the SME address parameters. The following TON values are defined:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 5-3: TON values</caption>
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">TON</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Unknown</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000000</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>International</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000001</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>National</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000010</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Network Specific</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000011</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Subscriber Number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000100</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Alphanumeric</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000101</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Abbreviated</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000110</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="2"><div class="content"><div class="paragraph">
<p>All other values reserved</p>
</div></div></td>
</tr>
</tbody>
</table>`},"5.2.6":{id:`5.2.6`,label:`5.2.6`,title:`addr_npi, source_addr_npi, dest_addr_npi, esme_addr_npi`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>These fields define the Numeric Plan Indicator (NPI) to be used in the SME address parameters. The following NPI values are defined:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 5-4: NPI values</caption>
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">NPI</th>
<th class="tableblock halign-left valign-top">Value</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Unknown</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000000</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ISDN (E163/E164)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000001</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Data (X.121)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000011</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Telex (F.69)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000100</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Land Mobile (E.212)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00000110</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>National</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00001000</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Private</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00001001</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ERMES</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00001010</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Internet (IP)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00001110</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>WAP Client Id (to be defined by WAP Forum)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>00010010</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="2"><div class="content"><div class="paragraph">
<p>All other values reserved</p>
</div></div></td>
</tr>
</tbody>
</table>`},"5.2.7":{id:`5.2.7`,label:`5.2.7`,title:`address_range`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>address_range</code> parameter is used in the <code>bind_receiver</code> and <code>bind_transceiver</code> command to specify a set of SME addresses serviced by the ESME client. A single SME address may also be specified in the address_range parameter. UNIX Regular Expression notation should be used to specify a range of addresses (Refer to Appendix A.)</p>
</div>
<div class="paragraph">
<p>Messages addressed to any destination in this range shall be routed to the ESME.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
For IP addresses, it is only possible to specify a single IP address. A range of IP addresses is not allowed. IP version 6.0 is not currently supported in this version of the protocol.
</td>
</tr>
</table>
</div>`},"5.2.8":{id:`5.2.8`,label:`5.2.8`,title:`source_addr`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>Specifies the address of SME which originated this message. An ESME which is implemented as a single SME address, may set this field to NULL to allow the SMSC to default the source address of the submitted message.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
An IP address is specified in &#8220;aaa.bbb.ccc.ddd&#8221; notation. IP version 6.0 is not supported in V3.4 of the SMPP protocol.
</td>
</tr>
</table>
</div>`},"5.2.9":{id:`5.2.9`,label:`5.2.9`,title:`destination_addr`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>Specifies the destination SME address. For mobile terminated messages, this is the directory number of the recipient MS.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
An IP address is specified in &#8220;aaa.bbb.ccc.ddd&#8221; notation. IP version 6.0 is not supported in V3.4 of the SMPP protocol.
</td>
</tr>
</table>
</div>`},"5.2.10":{id:`5.2.10`,label:`5.2.10`,title:`esme_addr`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>Specifies the address of an ESME address to which an alert_notification
should be routed.</p>
</div>
<div class="paragraph">
<p><strong>Notes</strong></p>
</div>
<div class="paragraph">
<p>An IP address is specified in &#8220;aaa.bbb.ccc.ddd&#8221; notation. IP version
6.0 is not supported in V3.4 of the SMPP protocol.</p>
</div>`},"5.2.11":{id:`5.2.11`,label:`5.2.11`,title:`service_type`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The service_type parameter can be used to indicate the SMS Application
service associated with the message. Specifying the service_type allows
the ESME to:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Avail of enhanced messaging services such as message
&#8216;replace_if_present&#8217; by service type (generic).</p>
</li>
<li>
<p>Control the teleservice used on the air interface (e.g.\xA0ANSI-136/TDMA,
IS-95/CDMA).</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>SMSC’s may implicitly associate a &#8220;replace if present&#8221; function from
the indicated service_type in a message submission operation, i.e., the
SMSC will always replace an existing message pending delivery, that has
the same originating and destination address as the submitted message.
For example, an SMSC can ensure that a Voice Mail System using a
service_type of &#8220;VMA&#8221; has at most one outstanding notification per
destination MS by automatically invoking the &#8220;replace if present&#8221;
function.</p>
</div>
<div class="paragraph">
<p>The following generic service_types are defined:</p>
</div>
<div class="paragraph">
<p>(NULL) Default</p>
</div>
<div class="paragraph">
<p>&#8220;CMT&#8221; Cellular Messaging</p>
</div>
<div class="paragraph">
<p>&#8220;CPT&#8221; Cellular Paging</p>
</div>
<div class="paragraph">
<p>&#8220;VMN&#8221; Voice Mail Notification</p>
</div>
<div class="paragraph">
<p>&#8220;VMA&#8221; Voice Mail Alerting</p>
</div>
<div class="paragraph">
<p>&#8220;WAP&#8221; Wireless Application Protocol</p>
</div>
<div class="paragraph">
<p>&#8220;USSD&#8221; Unstructured Supplementary Services Data</p>
</div>
<div class="paragraph">
<p>All other values are carrier specific and are defined by mutual
agreement between the SMSC Service Provider and the ESME application.</p>
</div>`},"5.2.12":{id:`5.2.12`,label:`5.2.12`,title:`esm_class`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The esm_class parameter is used to indicate special message attributes associated with the short message.</p>
</div>
<div class="paragraph">
<p>The esm_class parameter is encoded as follows in the <code>submit_sm</code>, <code>submit_multi</code> and <code>data_sm</code> (ESME &#8594; SMSC) PDUs:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="33.3333%">
<col width="33.3333%">
<col width="33.3334%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Bits</th>
<th class="tableblock halign-left valign-top">7 6 5 4 3 2 1 0</th>
<th class="tableblock halign-left valign-top">Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>Messaging Mode (bits 1-0)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x x x x x 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Default SMSC Mode (e.g. Store and Forward)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x x x x x 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datagram mode</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x x x x x 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Forward (i.e. Transaction) mode</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x x x x x 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Store and Forward mode (use to select Store and Forward mode if Default SMSC Mode is non Store and Forward)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>Message Type (bits 5-2)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Default message Type (i.e. normal message)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 1 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains ESME Delivery Acknowledgement</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 1 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains ESME Manual/User Acknowledgement</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>GSM Network Specific Features (bits 7-6)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0 0 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No specific features selected</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0 1 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UDHI Indicator (only relevant for MT short messages)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1 0 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Set Reply Path (only relevant for GSM network)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1 1 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Set UDHI and Reply Path (only relevant for GSM network)</p>
</div></div></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>The <code>esm_class</code> parameter is encoded as follows in a <code>deliver_sm</code> and <code>data_sm</code> (SMSC &#8594; ESME) PDUs:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="33.3333%">
<col width="33.3333%">
<col width="33.3334%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Bits</th>
<th class="tableblock halign-left valign-top">7 6 5 4 3 2 1 0</th>
<th class="tableblock halign-left valign-top">Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Message Mode (bits 1-0)not applicable - ignore bits 0 and 1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>Message Type (bits 5-2)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Default message Type (i.e. normal message)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 0 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains SMSC Delivery Receipt</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 1 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains SME Delivery Acknowledgement</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 0 1 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 1 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains SME Manual/User Acknowledgment</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 1 0 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 1 1 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains Conversation Abort (Korean CDMA)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 0 1 1 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>x x 1 0 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Short Message contains Intermediate Delivery Notification</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top" colspan="2"><div class="content"><div class="paragraph">
<p>all other values reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>GSM Network Specific Features (bits 7-6)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0 0 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No specific features selected</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0 1 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UDHI Indicator set</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1 0 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reply Path</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1 1 x x x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UDHI and Reply Path</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top" colspan="2"><div class="content"><div class="paragraph">
<p>all other values reserved</p>
</div></div></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>The default setting of the <code>esm_class</code> parameter is 0x00.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="ulist">
<ul>
<li>
<p>If an ESME encodes GSM User Data Header information in the short message user data, it must set the UDHI flag in the <code>esm_class</code> field.</p>
</li>
<li>
<p>If the SMSC delivers a short message that contains GSM User Data Header information encoded in the <code>short_message</code> or <code>message_payload</code> parameter, it must set the UDHI flag in the <code>esm_class</code> field.</p>
</li>
<li>
<p>For GSM networks, the concatenation related optional parameters (<code>sar_msg_ref_num</code>, <code>sar_total-segments</code>, <code>sar_segment_seqnum</code>) or port addressing related optional parameters (<code>source_port</code>, <code>destination_port</code>) cannot be used in conjunction with encoded User Data Header in the <code>short_message</code> (user data) field. This means that the above listed optional parameters cannot be used if the User Data Header Indicator flag is set.</p>
</li>
</ul>
</div>
</td>
</tr>
</table>
</div>`},"5.2.13":{id:`5.2.13`,label:`5.2.13`,title:`protocol_id`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p><strong>GSM</strong></p>
</div>
<div class="paragraph">
<p>Set according to GSM 03.40 [GSM 03.40]</p>
</div>
<div class="paragraph">
<p><strong>ANSI-136 (TDMA)</strong></p>
</div>
<div class="paragraph">
<p>For mobile terminated messages, this field is not used and is therefore
ignored by the SMSC. For ANSI-136 mobile originated messages, the SMSC
should set this value to NULL.</p>
</div>
<div class="paragraph">
<p><strong>IS-95 (CDMA)</strong></p>
</div>
<div class="paragraph">
<p>For mobile terminated messages, this field is not used and is therefore
ignored by the SMSC. For IS-95 mobile originated messages, the SMSC
should set this value to NULL.</p>
</div>`},"5.2.14":{id:`5.2.14`,label:`5.2.14`,title:`priority_flag`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The priority_flag parameter allows the originating SME to assign a
priority level to the short message.</p>
</div>
<div class="paragraph">
<p>Four Priority Levels are supported:</p>
</div>
<div class="paragraph">
<p>0 = Level 0 (lowest) priority</p>
</div>
<div class="paragraph">
<p>1 = Level 1 priority</p>
</div>
<div class="paragraph">
<p>2 = Level 2 priority</p>
</div>
<div class="paragraph">
<p>3 = Level 3 (highest) priority</p>
</div>
<div class="quoteblock">
<blockquote>
<div class="paragraph">
<p>3=Reserved</p>
</div>
</blockquote>
</div>
<div class="paragraph">
<p>These are applied in different networks as follows:-</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Priority Level</th>
<th class="tableblock halign-left valign-top">GSMᵃ</th>
<th class="tableblock halign-left valign-top">ANSI-136</th>
<th class="tableblock halign-left valign-top">IS-95</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">non-priority</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bulk</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Normal</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Normal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interactive</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Urgent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Urgent</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">priority</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Very Urgent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Emergency</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All other values reserved</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-5: SMPP Message Priority values</p>
</div>
<div class="paragraph">
<p>ᵃ For GSM mobile terminated, messages with priority greater than Level 0
are treated as priority when making a delivery attempt (i.e.\xA0a delivery
attempt is made even when MWD is set in the HLR).</p>
</div>`},"5.2.15":{id:`5.2.15`,label:`5.2.15`,title:`schedule_delivery_time`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>This parameter specifies the scheduled time at which the message
delivery should be first attempted.</p>
</div>
<div class="paragraph">
<p>It defines either the absolute date and time or relative time from the
current SMSC time at which delivery of this message will be attempted by
the SMSC.</p>
</div>
<div class="paragraph">
<p>It can be specified in either absolute time format or relative time
format. The encoding of a time format is specified in Section <a href="/utils/smpp-spec/7.1.1">7.1.1</a>.</p>
</div>`},"5.2.16":{id:`5.2.16`,label:`5.2.16`,title:`validity_period`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The validity_period parameter indicates the SMSC expiration time, after
which the message should be discarded if not delivered to the
destination. It can be defined in absolute time format or relative time
format. The encoding of absolute and relative time format is specified
in Section <a href="/utils/smpp-spec/7.1.1">7.1.1</a>.</p>
</div>`},"5.2.17":{id:`5.2.17`,label:`5.2.17`,title:`registered_delivery`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>registered_delivery</code> parameter is used to request an SMSC delivery receipt and/or SME originated acknowledgements. The following values are defined:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="33.3333%">
<col width="33.3333%">
<col width="33.3334%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Bits</th>
<th class="tableblock halign-right valign-top">7 6 5 4 3 2 1 0</th>
<th class="tableblock halign-left valign-top">Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>SMSC Delivery Receipt (bits 1 and 0)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x x x 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No SMSC Delivery Receipt requested (default)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x x x 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMSC Delivery Receipt requested where final delivery outcome is delivery success or failure</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x x x 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMSC Delivery Receipt requested where the final delivery outcome is delivery failure</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x x x 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>SME originated Acknowledgement (bits 3 and 2)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x 0 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No recipient SME acknowledgment requested (default)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x 0 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SME Delivery Acknowledgement requested</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x 1 0 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SME Manual/User Acknowledgment requested</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x x 1 1 x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Both Delivery and Manual/User Acknowledgment requested</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>Intermediate Notification (bit 5)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x 0 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No Intermediate notification requested (default)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>x x x 1 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Intermediate notification requested</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="3"><div class="content"><div class="paragraph">
<p>all other values reserved</p>
</div></div></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>The default setting of the <code>registered_delivery</code> parameter is <code>0x00</code>.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
A delivery receipt is returned only when the message has reached a non-delivered final state such as cancelled or undeliverable, etc.
</td>
</tr>
</table>
</div>
<div class="admonitionblock warning">
<table>
<tr>
<td class="icon">
<div class="title">Warning</div>
</td>
<td class="content">
Support for Intermediate Notification Functionality is specific to the SMSC implementation and is beyond the scope of the SMPP Protocol Specification.
</td>
</tr>
</table>
</div>`},"5.2.18":{id:`5.2.18`,label:`5.2.18`,title:`replace_if_present_flag`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>replace_if_present_flag</code> parameter is used to request the SMSC to replace a previously submitted message, that is still pending delivery. The SMSC will replace an existing message provided that the source address, destination address and <code>service_type</code> match the same fields in the new message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Don’t replace (default)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Replace</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>2 - 255</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>ESME applications that use this SMSC messaging function should use the same <code>service_type</code> and set the <code>replace_if_present_flag</code> parameter consistently to <code>1</code> for all messages, including the first message. This ensures that the SMSC has at most one message pending per destination SME for a particular application (e.g. voice mail notification).</p>
</div>`},"5.2.19":{id:`5.2.19`,label:`5.2.19`,title:`data_coding`,parent:`5.2`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-right valign-top">Bits 7 6 5 4 3 2 1 0</th>
<th class="tableblock halign-left valign-top">Meaning Notes</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 0 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMSC Default Alphabet</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 0 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IA5 (CCITT T.50)/ASCII (ANSI X3.4) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 0 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Octet unspecified (8-bit binary) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 0 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Latin 1 (ISO-8859-1) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 1 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Octet unspecified (8-bit binary) a</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 1 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JIS (X 0208-1990) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 1 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cyrillic (ISO-8859-5) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 0 1 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Latin/Hebrew (ISO-8859-8) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 0 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UCS2 (ISO/IEC-10646) a</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 0 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Pictogram Encoding b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 0 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ISO-2022-JP (Music Codes) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 0 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 1 0 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 1 0 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Extended Kanji JIS(X 0212-1990) b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 1 1 0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>KS C 5601 b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>0 0 0 0 1 1 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top" colspan="2"><p class="tableblock"><code>&#8230;&#8203;</code></p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>1 0 1 1 1 1 1 1</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>1 1 0 0 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>GSM MWI control - see [GSM 03.38] d</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>1 1 0 1 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>GSM MWI control - see [GSM 03.38] d</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>1 1 1 0 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><code>1 1 1 1 x x x x</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>GSM message class control - see [GSM 03.38] e</p>
</div></div></td>
</tr>
</tbody>
</table>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p>These coding schemes are common to GSM, TDMA and CDMA. The SMPP protocol allows ESME applications to use the same DCS value (i.e. the GSM 03.38 value) for all three technologies.</p>
</li>
<li>
<p>In cases where a Data Coding Scheme is defined for TDMA and/ or CDMA but not defined for GSM, SMPP uses GSM 03.38 reserved values.</p>
</li>
<li>
<p>There is no default setting for the <code>data_coding</code> parameter.</p>
</li>
<li>
<p>The <code>data_coding</code> parameter will evolve to specify Character code settings only. Thus the recommended way to specify GSM MWI control is by specifying the relevant settings in the optional parameters <code>ms_msg_wait_facilities</code> and <code>ms_validity</code>.</p>
</li>
<li>
<p>The <code>data_coding</code> parameter will evolve to specify Character code settings only. Thus the recommended way to specify GSM message class control is by specifying the relevant setting in the optional parameter <code>dest_addr_subunit</code>.</p>
</li>
</ol>
</div>
</td>
</tr>
</table>
</div>`},"5.2.20":{id:`5.2.20`,label:`5.2.20`,title:`sm_default_msg_id`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>sm_default_msg_id</code> parameter specifies the SMSC index of a pre-defined (canned) message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="50%">
<col width="50%">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1 - 254</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Allowed values</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>255</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved</p>
</div></div></td>
</tr>
</tbody>
</table>`},"5.2.21":{id:`5.2.21`,label:`5.2.21`,title:`sm_length`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>sm_length parameter</code> specifies the length of the short_message parameter in octets. The <code>sm_length</code> should be set to <code>0</code> in the <code>submit_sm</code>,<code>submit_multi</code>, and <code>deliver_sm</code> PDUs if the <code>message_payload</code> parameter is being used to send user data larger than 254 octets.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="75%">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>no user data in short message field</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1-254</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>allowed</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>255</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>not allowed</p>
</div></div></td>
</tr>
</tbody>
</table>`},"5.2.22":{id:`5.2.22`,label:`5.2.22`,title:`short_message`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>short_message</code> parameter contains the user data. A maximum of 254 octets can be sent. ESME’s should use the optional <code>message_payload</code> parameter in <code>submit_sm</code>, <code>submit_multi</code>, and <code>deliver_sm</code> to send larger user data sizes.</p>
</div>`},"5.2.23":{id:`5.2.23`,label:`5.2.23`,title:`message_id`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The unique message identifier reference assigned by the SMSC to each submitted short message. It is an opaque value and is set according to SMSC implementation. It is returned by the SMSC in the <code>submit_sm_resp</code>, <code>submit_multi_resp</code>, <code>deliver_sm_resp</code> and <code>data_sm_resp</code> PDUs and may be used by the ESME in subsequent SMPP operations relating to the short message, e.g. the ESME can use the <code>query_sm</code> operation to query a previously submitted message using the SMSC <code>message_id</code> as the message handle.</p>
</div>`},"5.2.24":{id:`5.2.24`,label:`5.2.24`,title:`number_of_dests`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The <code>number_of_dests</code> parameter indicates the number of <code>dest_address</code> structures that are to follow in the <code>submit_multi</code> operation.</p>
</div>
<div class="paragraph">
<p>A maximum of 254 destination address structures are allowed.</p>
</div>`},"5.2.25":{id:`5.2.25`,label:`5.2.25`,title:`dest_flag`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>Flag which will identify whether destination address is a Distribution
List (DL) name or SME address.</p>
</div>
<div class="paragraph">
<p>1 - SME Address</p>
</div>
<div class="paragraph">
<p>2 - Distribution List Name</p>
</div>`},"5.2.26":{id:`5.2.26`,label:`5.2.26`,title:`no_unsuccess`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The number of unsuccessful SME destinations to which delivery was
attempted for a submit_multi operation.</p>
</div>`},"5.2.27":{id:`5.2.27`,label:`5.2.27`,title:`dl_name`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The reference name for a distribution list provisioned on the SMSC.
Distribution list names are defined by mutual agreement between the SMSC
and the ESME.</p>
</div>`},"5.2.28":{id:`5.2.28`,label:`5.2.28`,title:`message_state`,parent:`5.2`,children:[],html:`<div class="paragraph">
<p>The following is a list of allowable states for a short message. The
message_state value is returned by the SMSC to the ESME as part of the
query_sm_resp PDU.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="34%">
<col width="33%">
<col width="33%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Message State</th>
<th class="tableblock halign-left valign-top">Value</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ENROUTE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The message is in enroute state.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELIVERED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is delivered to destination</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EXPIRED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message validity period has expired.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELETED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message has been deleted.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNDELIVERABLE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is undeliverable</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ACCEPTED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in accepted state (i.e.\xA0has been manually read
on behalf of the subscriber by customer service)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNKNOWN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in invalid state</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">REJECTED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in a rejected state</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-6: Message States</p>
</div>`},"5.3":{id:`5.3`,label:`5.3`,title:`SMPP Optional Parameter Description`,parent:`5`,children:[`5.3.1`,`5.3.2`],html:``},"5.3.1":{id:`5.3.1`,label:`5.3.1`,title:`Optional Parameter Tag Identifiers`,parent:`5.3`,children:[],html:`<div class="paragraph">
<p>Optional Parameters are fields, which may be optionally included in an SMPP message. Optional Parameters must always appear at the end of a message, in the "Optional Parameters" section of the SMPP PDU. However, they may be included in any convenient order within the "Optional Parameters" section of the SMPP PDU and need not be encoded in the order presented in this document.</p>
</div>
<div class="paragraph">
<p>For a particular SMPP PDU, the ESME or SMSC may include some, all or none of the defined optional parameters as required for the particular application context. For example a paging system may in an SMPP <code>submit_sm</code> operation, include only the <code>callback number</code> related optional parameters.</p>
</div>
<div class="paragraph">
<p>All SMPP optional parameters have a 16 bit Parameter Tag Identifier. The SMPP protocol defines the following Parameter Tag blocks:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="75%">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x0000</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x0001 - 0x00FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMPP defined optional parameters</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x0100 - 0x01FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x0200 - 0x05FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMPP defined optional parameters</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x0600 - 0x10FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved for SMPP Protocol Extension</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x1100 - 0x11FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x1200 - 0x13FF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMPP defined optional parameters</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x1400 - 0x3FFF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved for SMSC Vendor specific optional parameters</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>0x4000 - 0xFFFF</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reserved</p>
</div></div></td>
</tr>
</tbody>
</table>`},"5.3.2":{id:`5.3.2`,label:`5.3.2`,title:`SMPP Optional Parameter Tag definitions`,parent:`5.3`,children:`5.3.2.1,5.3.2.2,5.3.2.3,5.3.2.4,5.3.2.5,5.3.2.6,5.3.2.7,5.3.2.8,5.3.2.9,5.3.2.10,5.3.2.11,5.3.2.12,5.3.2.13,5.3.2.14,5.3.2.15,5.3.2.16,5.3.2.17,5.3.2.18,5.3.2.19,5.3.2.20,5.3.2.21,5.3.2.22,5.3.2.23,5.3.2.24,5.3.2.25,5.3.2.26,5.3.2.27,5.3.2.28,5.3.2.29,5.3.2.30,5.3.2.31,5.3.2.32,5.3.2.33,5.3.2.34,5.3.2.35,5.3.2.36,5.3.2.37,5.3.2.38,5.3.2.39,5.3.2.40,5.3.2.41,5.3.2.42,5.3.2.43,5.3.2.44`.split(`,`),html:`<div class="paragraph">
<p>The SMPP supported Optional Parameters and their associated Tag Values are listed in Table 5-7 below. The optional parameters are described individually in the following sections.</p>
</div>
<div class="paragraph">
<p>Generic optional parameters may be applicable to all wireless network technologies i.e., GSM/iDEN, TDMA and CDMA.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="33.3333%">
<col width="33.3333%">
<col width="33.3334%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Tag</th>
<th class="tableblock halign-left valign-top">Value</th>
<th class="tableblock halign-left valign-top">Wireless Network Technology</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0005</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_network_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0006</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_bearer_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0007</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_telematics_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0008</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_subunit</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_network_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000E</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_bearer_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x000F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_telematics_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0010</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">qos_time_to_live</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0017</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0019</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">additional_status_info_text</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x001D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receipted_message_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x001E</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_msg_wait_facilities</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0030</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0201</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0202</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0203</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0204</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_response_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0205</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020B</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020C</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total-segments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020E</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x020F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SC_interface_version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0210</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_pres_ind</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0302</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_atag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0303</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">number_of_messages</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0304</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0381</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA, GSM, iDEN</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dpf_result</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0420</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">set_dpf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0421</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_availability_status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0422</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">network_error_code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0423</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0424</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">delivery_failure_reason</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0425</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">more_messages_to_send</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0426</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_state</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0427</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ussd_service_op</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0501</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">GSM (USSD)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">display_time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1201</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sms_signal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1203</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_validity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1204</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA, TDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_on_message_delivery</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x130C</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_reply_type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1380</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_session_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1383</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDMA</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-7: Optional Parameter Tag values</p>
</div>`},"5.3.2.1":{id:`5.3.2.1`,label:`5.3.2.1`,title:`dest_addr_subunit`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The dest_addr_subunit parameter is used to route messages when received
by a mobile station, for example to a smart card in the mobile station
or to an external device connected to the mobile station.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_addr_subunit</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00 = Unknown (default)0x01 = MS Display0x02 =
Mobile Equipment0x03 = Smart Card 1 (expected to be SIM if a SIM exists
in the MS)0x04 = External Unit 15 to 255 = reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.2":{id:`5.3.2.2`,label:`5.3.2.2`,title:`source_addr_subunit`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_addr_subunit parameter is used to indicate where a message
originated in the mobile station, for example a smart card in the mobile
station or an external device connected to the mobile station.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_addr_subunit</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">see <a href="/utils/smpp-spec/5.3.2.1">5.3.2.1</a></p></td>
</tr>
</tbody>
</table>`},"5.3.2.3":{id:`5.3.2.3`,label:`5.3.2.3`,title:`dest_network_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The dest_network_type parameter is used to indicate a network type
associated with the destination address of a message. In the case that
the receiving system (e.g.\xA0SMSC) does not support the indicated network
type, it may treat this a failure and return a response PDU reporting a
failure.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_network_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00 = Unknown0x01 = GSM0x02 = ANSI-136/TDMA0x03 =
IS-95/CDMA0x04 = PDC0x05 = PHS0x06 = iDEN0x07 = AMPS0x08 = Paging
Network9 to 255 = reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.4":{id:`5.3.2.4`,label:`5.3.2.4`,title:`source_network_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_network_type parameter is used to indicate the network type
associated with the device that originated the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_network_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">see <a href="/utils/smpp-spec/5.3.2.3">5.3.2.3</a></p></td>
</tr>
</tbody>
</table>`},"5.3.2.5":{id:`5.3.2.5`,label:`5.3.2.5`,title:`dest_bearer_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The dest_bearer_type parameter is used to request the desired bearer for
delivery of the message to the destination address. In the case that the
receiving system (e.g.\xA0SMSC) does not support the indicated bearer type,
it may treat this a failure and return a response PDU reporting a
failure.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_bearer_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00 = Unknown0x01 = SMS0x02 = Circuit Switched Data
(CSD)0x03 = Packet Data0x04 = USSD0x05 = CDPD0x06 = DataTAC0x07 =
FLEX/ReFLEX0x08 = Cell Broadcast (cellcast)9 to 255 = reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.6":{id:`5.3.2.6`,label:`5.3.2.6`,title:`source_bearer_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_bearer_type parameter indicates the wireless bearer over
which the message originated.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_bearer_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">see <a href="/utils/smpp-spec/5.3.2.5">5.3.2.5</a></p></td>
</tr>
</tbody>
</table>`},"5.3.2.7":{id:`5.3.2.7`,label:`5.3.2.7`,title:`dest_telematics_id`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>This parameter defines the telematic interworking to be used by the
delivering system for the destination address. This is only useful when
a specific dest_bearer_type parameter has also been specified as the
value is bearer dependent. In the case that the receiving system
(e.g.\xA0SMSC) does not support the indicated telematic interworking, it
may treat this a failure and return a response PDU reporting a failure.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_telematics_id</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">to be defined</p></td>
</tr>
</tbody>
</table>`},"5.3.2.8":{id:`5.3.2.8`,label:`5.3.2.8`,title:`source_telematics_id`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_telematics_id parameter indicates the type of telematics
interface over which the message originated.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_telematics_id</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">see <a href="/utils/smpp-spec/5.3.2.7">5.3.2.7</a></p></td>
</tr>
</tbody>
</table>`},"5.3.2.9":{id:`5.3.2.9`,label:`5.3.2.9`,title:`qos_time_to_live`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>This parameter defines the number of seconds which the sender requests
the SMSC to keep the message if undelivered before it is deemed expired
and not worth delivering. If the parameter is not present, the SMSC may
apply a default value.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">qos_time_to_live</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number of seconds for message to be retained by the
receiving system.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.10":{id:`5.3.2.10`,label:`5.3.2.10`,title:`payload_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The payload_type parameter defines the higher layer PDU type contained
in the message payload.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">payload_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 Default. In the case of a WAP application, the
default higher layer message type is a WDP message. See [WDP] for
details. 1 WCMP message. Wireless Control Message Protocol formatted
data. See [WCMP] for details. values 2 to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.11":{id:`5.3.2.11`,label:`5.3.2.11`,title:`additional_status_info_text`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The additional_status_info_text parameter gives an ASCII textual
description of the meaning of a response PDU. It is to be used by an
implementation to allow easy diagnosis of problems.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">additional_status_info_text</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 - 256</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Free format text to allow
implementations to supply the most useful information for problem
diagnosis. Maximum length is 256 octets.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.12":{id:`5.3.2.12`,label:`5.3.2.12`,title:`receipted_message_id`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The receipted_message_id parameter indicates the ID of the message being
receipted in an SMSC Delivery Receipt. This is the opaque SMSC message
identifier that was returned in the message_id parameter of the SMPP
response PDU that acknowledged the submission of the original message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">receipted_message_id</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 - 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMSC handle of the message being
receipted.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.13":{id:`5.3.2.13`,label:`5.3.2.13`,title:`ms_msg_wait_facilities`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The ms_msg_wait_facilities parameter allows an indication to be provided
to an MS that there are messages waiting for the subscriber on systems
on the PLMN. The indication can be an icon on the MS screen or other MMI
indication.</p>
</div>
<div class="paragraph">
<p>The ms_msg_wait_facilities can also specify the type of message
associated with the message waiting indication.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_msg_wait_facilities</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bit mask</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bits 7…0 I00000TT This parameter controls the
indication and specifies the message type (of the message associated
with the MWI) at the mobile station. The Indicator is encoded in bit 7
as follows: 0 = Set Indication Inactive 1 = Set Indication Active The
Type of Message associated with the MWI is encoded in bits 0 and 1 as
follows: 00 = Voicemail Message Waiting 01 = Fax Message Waiting 10 =
Electronic Mail Message Waiting 11 = Other Message Waiting</p></td>
</tr>
</tbody>
</table>`},"5.3.2.14":{id:`5.3.2.14`,label:`5.3.2.14`,title:`privacy_indicator`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The privacy_indicator indicates the privacy level of the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">privacy_indicator</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Privacy Level 0 (Not Restricted) (default)1 =
Privacy Level 1 (Restricted)2 = Privacy Level 2 (Confidential)3 =
Privacy Level 3 (Secret)values 4 to 255 are reserved</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table 5-8: Privacy Indicator values</p>
</div>`},"5.3.2.15":{id:`5.3.2.15`,label:`5.3.2.15`,title:`source_subaddress`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_subaddress parameter specifies a subaddress associated with
the originator of the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var 2 - 23</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The first octet of the data field is a
Type of Subaddress tag and indicates the type of subaddressing
information included, and implies the type and length of subaddressing
information which can accompany this tag value in the data field. Valid
Tag values are: 00000001 - Reserved 00000010 - Reserved 10000000 - NSAP
(Even) [ITUT X.213] 10001000 - NSAP (Odd) [ITUT X.213] 10100000 - User
Specified All other values Reserved The remaining octets contain the
subaddress. A NSAP address shall be encoded using the preferred binary
encoding specified in [ITUT X.213]. In this case the subaddress field
contains the Authority and Format Identifier. A User Specified
subaddress is encoded according to user specification, subject to a
maximum of 22 octets.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.16":{id:`5.3.2.16`,label:`5.3.2.16`,title:`dest_subaddress`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The dest_subaddress parameter specifies a subaddress associated with the
destination of the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dest_subaddress</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var 2 - 23</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See <a href="/utils/smpp-spec/5.3.2.15">5.3.2.15</a> for parameter encoding.</p></td>
</tr>
</tbody>
</table>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
The dest_subaddress parameter is not supported in the SMPP
submit_multi PDU.
</td>
</tr>
</table>
</div>`},"5.3.2.17":{id:`5.3.2.17`,label:`5.3.2.17`,title:`user_message_reference`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>A reference assigned by the originating SME to the short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_message_reference</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All values allowed.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.18":{id:`5.3.2.18`,label:`5.3.2.18`,title:`user_response_code`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>A response code set by the user in a User Acknowledgement/Reply message.
The response codes are application specific.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">user_response_code</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 to 255 (IS-95 CDMA)0 to 15 (CMT-136 TDMA)</p></td>
</tr>
</tbody>
</table>`},"5.3.2.19":{id:`5.3.2.19`,label:`5.3.2.19`,title:`language_indicator`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The language_indicator parameter is used to indicate the language of the
short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">language_indicator</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = unspecified (default)1 = english2 = french3 =
spanish4 = german5 = Portugueserefer to [CMT-136] for other values</p></td>
</tr>
</tbody>
</table>`},"5.3.2.20":{id:`5.3.2.20`,label:`5.3.2.20`,title:`source_port`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The source_port parameter is used to indicate the application port
number associated with the source address of the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">source_port</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All values allowed.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.21":{id:`5.3.2.21`,label:`5.3.2.21`,title:`destination_port`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The destination_port parameter is used to indicate the application port
number associated with the destination address of the message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">destination_port</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All values allowed.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.22":{id:`5.3.2.22`,label:`5.3.2.22`,title:`sar_msg_ref_num`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The sar_msg_ref_num parameter is used to indicate the reference number
for a particular concatenated short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_msg_ref_num</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter shall contain a originator generated
reference number so that a segmented short message may be reassembled
into a single original message. This allows the parallel transmission of
several segmented messages. This reference number shall remain constant
for every segment which makes up a particular concatenated short
message. When present, the PDU must also contain the sar_total-segments
and sar_segment_seqnum parameters. Otherwise this parameter shall be
ignored.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.23":{id:`5.3.2.23`,label:`5.3.2.23`,title:`sar_total-segments`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The sar_total-segments parameter is used to indicate the total number of
short messages within the concatenated short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_total-segments</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This parameter shall contain a value in the range 1
to 255 indicating the total number of fragments within the concatenated
short message. The value shall start at 1 and remain constant for every
short message which makes up the concatenated short message. When
present, the PDU must also contain the sar_msg_ref_num and
sar_segment_seqnum parameters. Otherwise this parameter shall be
ignored.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.24":{id:`5.3.2.24`,label:`5.3.2.24`,title:`sar_segment_seqnum`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The sar_segment_seqnum parameter is used to indicate the sequence number
of a particular short message within the concatenated short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sar_segment_seqnum</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This octet shall contain a value in the range 1 to
255 indicating the sequence number of a particular message within the
concatenated short message. The value shall start at 1 and increment by
one for every message sent within the concatenated short message. When
present, the PDU must also contain the sar_total_segments and
sar_msg_ref_num parameters. Otherwise this parameter shall be ignored.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.25":{id:`5.3.2.25`,label:`5.3.2.25`,title:`sc_interface_version`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The sc_interface_version parameter is used to indicate the SMPP version
supported by the SMSC. It is returned in the bind response PDUs.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sc_interface_version</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">values as per 5.2.4. (interface_version)</p></td>
</tr>
</tbody>
</table>`},"5.3.2.26":{id:`5.3.2.26`,label:`5.3.2.26`,title:`display_time`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The display_time parameter is used to associate a display time of the
short message on the MS.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">display_time</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Temporary1 = Default (default)2 = Invokevalues 3
to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.27":{id:`5.3.2.27`,label:`5.3.2.27`,title:`ms_validity`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The ms_validity parameter is used to provide an MS with validity
information associated with the received short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_validity</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Store Indefinitely (default)1 = Power Down2 =
SID based registration area3 = Display Onlyvalues 4 to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.28":{id:`5.3.2.28`,label:`5.3.2.28`,title:`dpf_result`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The dpf_result parameter is used in the data_sm_resp PDU to indicate if
delivery pending flag (DPF) was set for a delivery failure of the short
message..</p>
</div>
<div class="paragraph">
<p>If the dpf_result parameter is not included in the data_sm_resp PDU, the
ESME should assume that DPF is not set.</p>
</div>
<div class="paragraph">
<p>Currently this parameter is only applicable for the Transaction message
mode.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dpf_result</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = DPF not set1 = DPF setvalues 2 to 255 are
reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.29":{id:`5.3.2.29`,label:`5.3.2.29`,title:`set_dpf`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>An ESME may use the set_dpf parameter to request the setting of a
delivery pending flag (DPF) for certain delivery failure scenarios, such
as</p>
</div>
<div class="ulist">
<ul>
<li>
<p>MS is unavailable for message delivery (as indicated by the HLR)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The SMSC should respond to such a request with an alert_notification PDU
when it detects that the destination MS has become available.</p>
</div>
<div class="paragraph">
<p>The delivery failure scenarios under which DPF is set is SMSC
implementation and network implementation specific. If a delivery
pending flag is set by the SMSC or network (e.g.\xA0HLR), then the SMSC
should indicate this to the ESME in the data_sm_resp message via the
dpf_result parameter.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">set_dpf</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Setting of DPF for delivery failure to MS not
requested1 = Setting of DPF for delivery failure requested
(default)values 2 to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.30":{id:`5.3.2.30`,label:`5.3.2.30`,title:`ms_availability_status`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The ms_availability_status parameter is used in the alert_notification
operation to indicate the availability state of the MS to the ESME.</p>
</div>
<div class="paragraph">
<p>If the SMSC does not include the parameter in the alert_notification
operation, the ESME should assume that the MS is in an &#8220;available&#8221;
state.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ms_availability_status</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Available (Default)1 = Denied (e.g.\xA0suspended,
no SMS capability, etc.)2 = Unavailablevalues 3 to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.31":{id:`5.3.2.31`,label:`5.3.2.31`,title:`network_error_code`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The network_error_code parameter is used to indicate the actual network
error code for a delivery failure. The network error code is technology
specific.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">network_error_code</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sub-field Size Type Network Type 1 Integer
Error Code 2 Integer The first octet indicates the network type. The
following values are defined: 1 = ANSI-136 2 = IS-95 3 = GSM 4 =
Reserved All other values reserved. The remaining two octets specify the
actual network error code appropriate to the network type.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.32":{id:`5.3.2.32`,label:`5.3.2.32`,title:`message_payload`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The message_payload parameter contains the user data.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_payload</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set to length of user data</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Variable</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Short message user data. The maximum
size is SMSC and network implementation specific.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.33":{id:`5.3.2.33`,label:`5.3.2.33`,title:`delivery_failure_reason`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The delivery_failure_reason parameter is used in the data_sm_resp
operation to indicate the outcome of the message delivery attempt (only
applicable for transaction message mode). If a delivery failure due to a
network error is indicated, the ESME may check the network_error_code
parameter (if present) for the actual network error code.</p>
</div>
<div class="paragraph">
<p>The delivery_failure_reason parameter is not included if the delivery
attempt was successful.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">delivery_failure_reason</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Destination unavailable1 = Destination Address
Invalid (e.g.\xA0suspended, no SMS capability, etc.)2 = Permanent network
error3 = Temporary network error values 4 to are 255 reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.34":{id:`5.3.2.34`,label:`5.3.2.34`,title:`more_messages_to_send`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The more_messages_to_send parameter is used by the ESME in the submit_sm
and data_sm operations to indicate to the SMSC that there are further
messages for the same destination SME. The SMSC may use this setting for
network resource optimization.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">more_messages_to_send</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = No more messages to follow1 = More messages to follow
(default)values 2 to 255 are reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.35":{id:`5.3.2.35`,label:`5.3.2.35`,title:`message_state`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The message_state optional parameter is used by the SMSC in the
deliver_sm and data_sm PDUs to indicate to the ESME the final message
state for an SMSC Delivery Receipt.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">message_state</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Values as per section <a href="/utils/smpp-spec/5.2.28">5.2.28</a></p></td>
</tr>
</tbody>
</table>`},"5.3.2.36":{id:`5.3.2.36`,label:`5.3.2.36`,title:`callback_num`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The callback_num parameter associates a call back number with the message. In TDMA networks, it is possible to send and receive multiple callback numbers to/from TDMA mobile stations.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var 4 - 19</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bits 7…0000000D (octet 1)00000TTT (octet 2)0000NNNN (octet 3)XXXXXXX (octet 4)::XXXXXXX (octet N)</p></td>
</tr>
</tbody>
</table>`},"5.3.2.37":{id:`5.3.2.37`,label:`5.3.2.37`,title:`callback_num_pres_ind`,parent:`5.3.2`,children:[],html:`<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_pres_ind</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bit mask</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bits 7…0000ppssThis parameter controls the
presentation indication and screening of the CallBackNumber at the
mobile station. If present, the callback_num parameter must also be
present. The Presentation Indicator is encoded in bits 2 and 3 as
follows:00 = Presentation Allowed01 = Presentation Restricted10 = Number
Not Available11 = ReservedThe Screening Indicator is encoded in bits 0
and 1 as follows:00 = User provided, not screened01 = User provided,
verified and passed10 = User provided, verified and failed11 = Network
Provided.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.38":{id:`5.3.2.38`,label:`5.3.2.38`,title:`callback_num_atag`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The callback_num_atag parameter associates an alphanumeric display with
the call back number.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">callback_num_atag</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Var max 65</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet string</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alphanumeric display tag for call back
numberBits 7…0EEEEEEE (octet 1)XXXXXXX (octet 2):XXXXXXX (octet N)</p></td>
</tr>
</tbody>
</table>`},"5.3.2.39":{id:`5.3.2.39`,label:`5.3.2.39`,title:`number_of_messages`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The number_of_messages parameter is used to indicate the number of
messages stored in a mailbox.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">number_of_messages</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 to 99 = allowed values. values 100 to 255 are
reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.40":{id:`5.3.2.40`,label:`5.3.2.40`,title:`sms_signal`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The sms_signal parameter is used to provide a TDMA MS with alert tone
information associated with the received short message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sms_signal</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Encoded as per [CMT-136]</p></td>
</tr>
</tbody>
</table>`},"5.3.2.41":{id:`5.3.2.41`,label:`5.3.2.41`,title:`alert_on_message_delivery`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The alert_on_message_delivery parameter is set to instruct a MS to alert
the user (in a MS implementation specific manner) when the short message
arrives at the MS.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">alert_on_message_delivery</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets (= 0)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">There is no Value part associated with this parameter.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.42":{id:`5.3.2.42`,label:`5.3.2.42`,title:`its_reply_type`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The its_reply_type parameter is a required parameter for the CDMA
Interactive Teleservice as defined by the Korean PCS carriers [KORITS].
It indicates and controls the MS user’s reply method to an SMS delivery
message received from the ESME.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_reply_type</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = Digit1 = Number2 = Telephone No.3 = Password4 =
Character Line5 = Menu6 = Date7 = Time8 = Continuevalues 9 to 255 are
reserved</p></td>
</tr>
</tbody>
</table>`},"5.3.2.43":{id:`5.3.2.43`,label:`5.3.2.43`,title:`its_session_info`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The its_session_info parameter is a required parameter for the CDMA
Interactive Teleservice as defined by the Korean PCS carriers [KORITS].
It contains control information for the interactive session between an
MS and an ESME.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">its_session_info</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bits 7…0SSSS SSSS (octet 1)NNNN NNNE (octet
2)Octet 1 contains the session number (0 - 255) encoded in binary. The
session number remains constant for each session. The sequence number of
the dialogue unit (as assigned by the ESME) within the session is
encoded in bits 7..1 of octet 2.The End of Session Indicator indicates
the message is the end of the conversation session and is encoded in bit
0 of octet 2 as follows:0 = End of Session Indicator inactive.1 = End of
Session Indicator active.</p></td>
</tr>
</tbody>
</table>`},"5.3.2.44":{id:`5.3.2.44`,label:`5.3.2.44`,title:`ussd_service_op`,parent:`5.3.2`,children:[],html:`<div class="paragraph">
<p>The ussd_service_op parameter is required to define the USSD service
operation when SMPP is being used as an interface to a (GSM) USSD
system.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size octets</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parameter Tag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ussd_service_op</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Length of Value part in octets</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0 = PSSD indication1 = PSSR indication2 = USSR
request3 = USSN request4 to 15 = reserved16 = PSSD response17 = PSSR
response18 = USSR confirm19 = USSN confirm20 to 31 = reserved32 to 255 =
reserved for vendor specific USSD operations</p></td>
</tr>
</tbody>
</table>`},6:{id:`6`,label:`6`,title:`Network Implementation`,parent:null,children:[`6.1`,`6.2`],html:``},"6.1":{id:`6.1`,label:`6.1`,title:`Network Error Codes`,parent:`6`,children:[],html:`<div class="paragraph">
<p>The SMPP PDU, query_sm_resp contains an &#8220;error_code&#8221; field. The range
of values this field may have, depends entirely on the underlying
telecommunications network.</p>
</div>`},"6.2":{id:`6.2`,label:`6.2`,title:`Maximum Message Length`,parent:`6`,children:[],html:`<div class="paragraph">
<p>Each network variation is limited to some fixed maximum length. This may
be further affected by data coding scheme.</p>
</div>
<div class="paragraph">
<p>The SMSC, depending on configuration, may reject or truncate messages
that exceed the network allowed maximum.</p>
</div>`},7:{id:`7`,label:`7`,title:`General Definitions`,parent:null,children:[`7.1`,`7.2`],html:``},"7.1":{id:`7.1`,label:`7.1`,title:`Time Definitions`,parent:`7`,children:[`7.1.1`],html:``},"7.1.1":{id:`7.1.1`,label:`7.1.1`,title:`Time Format`,parent:`7.1`,children:[`7.1.1.1`,`7.1.1.2`],html:`<div class="paragraph">
<p>In this interface, all time/date related fields will be in ASCII with
the following format:</p>
</div>
<div class="paragraph">
<p><strong>&#8220;YYMMDDhhmmsstnnp&#8221; where</strong></p>
</div>
<div class="paragraph">
<p>&#8216;YY&#8217; last two digits of the year (00-99)</p>
</div>
<div class="paragraph">
<p>&#8216;MM&#8217; month (01-12)</p>
</div>
<div class="paragraph">
<p>&#8216;DD&#8217; day (01-31)</p>
</div>
<div class="paragraph">
<p>&#8216;hh&#8217; hour (00-23)</p>
</div>
<div class="paragraph">
<p>&#8216;mm&#8217; minute (00-59)</p>
</div>
<div class="paragraph">
<p>&#8216;ss&#8217; second (00-59)</p>
</div>
<div class="paragraph">
<p>&#8216;t&#8217; tenths of second (0-9)</p>
</div>
<div class="paragraph">
<p>&#8216;nn&#8217; Time difference in quarter hours between local time (as expressed
in the first 13 octets) and UTC (Universal Time Constant) time (00-48).</p>
</div>
<div class="paragraph">
<p>&#8216;p&#8217; - &#8220;+&#8221; Local time is in quarter hours advanced in relation to UTC
time.</p>
</div>
<div class="paragraph">
<p>&#8220;-&#8221; Local time is in quarter hours retarded in relation to UTC time.</p>
</div>
<div class="paragraph">
<p>&#8220;R&#8221; Local time is relative to the current SMSC time.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
Where responses are reported by the SMSC the local time of the
SMSC will be given, and the format will be &#8220;YYMMDDhhmmss&#8221;, with the
same definitions as above.
</td>
</tr>
</table>
</div>`},"7.1.1.1":{id:`7.1.1.1`,label:`7.1.1.1`,title:`Absolute Time format`,parent:`7.1.1`,children:[],html:`<div class="paragraph">
<p>This is the default format used by SMPP. Scheduled delivery times and
expiry times are specified in their global UTC format, including the
quarter hour offset and direction symbol &#8216;+&#8217; or &#8216;-&#8217;.</p>
</div>`},"7.1.1.2":{id:`7.1.1.2`,label:`7.1.1.2`,title:`Relative Time Format`,parent:`7.1.1`,children:[],html:`<div class="paragraph">
<p>Relative Time can be indicated by setting the UTC orientation flag to
&#8216;R&#8217; instead of &#8216;+&#8217; or &#8216;-&#8217;. In this form, the SMSC interprets the time
format as the number of years, months, days, hours, minutes and seconds
from the current SMSC time. Values for tenths of seconds &#8216;t&#8217; and UTC
offset &#8216;nn&#8217; are ignored and should be set to &#8216;0&#8217; and &#8216;00&#8217; respectively.</p>
</div>
<div class="paragraph">
<p>For example, the following time format &#8216;020610233429000R&#8217;:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>would be interpreted as a relative period of 2 years, 6 months, 10
days, 23 hours, 34 minutes and 29 seconds from the current SMSC time.</p>
</li>
</ul>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
An SMSC operator may choose to impose a limit on relative time
offsets, thus either rejecting a message that exceeds such a limit or
reducing the offset to the maximum relative time allowed.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>For example:- a typical validity period might be 7 days and a typical
scheduled delivery times might be 14 days from the submission time.</p>
</div>`},"7.2":{id:`7.2`,label:`7.2`,title:`Timer Definitions`,parent:`7`,children:[],html:`<div class="paragraph">
<p>It is recommended that the following timers be implemented for SMPP
transmitter and receiver sessions. All timers should be configurable.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
Definition of the various timer values is outside the scope of
this SMPP Protocol Specification.
</td>
</tr>
</table>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="34%">
<col width="33%">
<col width="33%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Timer</th>
<th class="tableblock halign-left valign-top">Action on expiration</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">session_init_timer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The network connection should be terminated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This
timer specifies the time lapse allowed between a network connection
being established and a bind_transmitter or bind_receiver request being
sent to the SMSC. This timer should be active on the SMSC.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enquire_link_timer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">An enquire_link request should be initiated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This
timer specifies the time lapse allowed between operations after which an
SMPP entity should interrogate whether it’s peer still has an active
session. This timer may be active on either communicating SMPP entity
(i.e.\xA0SMSC or ESME).</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">inactivity_timer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The SMPP session should be dropped.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This timer
specifies the maximum time lapse allowed between transactions, after
which period of inactivity, an SMPP entity may assume that the session
is no longer active. This timer may be active on either communicating
SMPP entity (i.e.\xA0SMSC or ESME).</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">response_timer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The entity which originated the SMPP Request may assume
that Request has not been processed and should take the appropriate
action for the particular SMPP operation in question.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This timer
specifies the time lapse allowed between an SMPP request and the
corresponding SMPP response. This timer may be active on either
communicating SMPP entity (i.e.\xA0SMSC or ESME).</p></td>
</tr>
</tbody>
</table>`},A:{id:`A`,label:``,title:`Appendix A: UNIX Regular Expressions`,parent:null,children:[],html:`<div class="paragraph">
<p>Full explanations of UNIX regular expressions can be found in section <a href="/utils/smpp-spec/5">5</a>
of the standard on-line UNIX manuals (man 5 regexp). Furthermore, many
UNIX books explain regular expressions and the various syntax used. This
section gives useful and applicable examples of regular expressions in
the context of the SMPP usage of same.</p>
</div>
<div class="paragraph">
<p>SMPP uses a regular expression in the bind_receiver PDU. The ESME uses
this to provide routing criteria to the SMSC, namely, TON, NPI and
routing_expr. The TON &amp; NPI values are fixed values where the
routing_expr itself is the regular expression.</p>
</div>
<div class="paragraph">
<p><strong>^1234</strong></p>
</div>
<div class="paragraph">
<p>The &#8216;^&#8217; char is used to represent &#8220;beginning with&#8221;, therefore ^1234 is
interpreted as MSISDNs beginning with 1234. This allows an ESME specify
a specific set of numbers based on a a given prefix common to all.</p>
</div>
<div class="paragraph">
<p><strong>5678$</strong></p>
</div>
<div class="paragraph">
<p>The ’\\(’ char is used to represent “ending with”, thus 5678\\)
will match any MSISDN ending with 5678.</p>
</div>
<div class="paragraph">
<p><strong>^123456$</strong></p>
</div>
<div class="paragraph">
<p>A combination of &#8216;^&#8217; and &#8216;$&#8217; at the beginning and end of a regular
expression, is used to specify an absolute address, i.e the above
expression will match MSISDNs beginning with and ending with 123456. The
only value ever matched to this will in fact be &#8216;123456&#8217; itself.</p>
</div>
<div class="paragraph">
<p><strong>[13579]$</strong></p>
</div>
<div class="paragraph">
<p>values within [] denote a character class. The above expression will
match MSISDNs ending with any of 1, 3, 5, 7 or 9. So this expression
will match MSISDNs ending in an odd digit. If a &#8216;^&#8217; character is placed
inside the &#8216;[&#8217;, then the match is based on any character not in the
specified class; e.g [^13579]$ will match MSISDNs not ending with any of
the specified digits.</p>
</div>`},B:{id:`B`,label:``,title:`Appendix B: Delivery Receipt Format`,parent:null,children:[],html:`<div class="paragraph">
<p>SMPP provides for return of an SMSC delivery receipt via the deliver_sm
or data_sm PDU, which indicates the delivery status of the message.</p>
</div>
<div class="paragraph">
<p>The informational content of an SMSC Delivery Receipt may be inserted
into the short_message parameter of the deliver_sm operation. The format
for this Delivery Receipt message is SMSC vendor specific but following
is a typical example of Delivery Receipt report.</p>
</div>
<div class="listingblock">
<div class="content">
<pre>id:IIIIIIIII sub:SSS dlvrd:DDD submit date:YYMMDDhhmm done date:YYMMDDhhmm stat:DDDDDDD err:E Text:.....</pre>
</div>
</div>
<div class="paragraph">
<p>The fields of the above delivery receipt example are explained in the
following table:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size (octets)</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String (Decimal)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The message ID allocated to the
message by the SMSC when originally submitted.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet String (Decimal)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number of short messages originally
submitted. This is only relevant when the original message was submitted
to a distribution list. The value is padded with leading zeros if
necessary.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dlvrd</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet Fixed Length String (Decimal)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number of short
messages delivered. This is only relevant where the original message was
submitted to a distribution list. The value is padded with leading zeros
if necessary.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">submit date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet Fixed Length String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The time and date at
which the short message was submitted. In the case of a message which
has been replaced, this is the date that the original message was
replaced. The format is as follows: YYMMDDhhmm where: YY = last two
digits of the year (00-99)MM = month (01-12)DD = day (01-31)hh = hour
(00-23)mm = minute (00-59)</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table B-1: Delivery Receipt Short Message Text Format</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="25%">
<col width="25%">
<col width="25%">
<col width="25%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Size (octets)</th>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">done date</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet Fixed Length String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The time and date at which
the short message reached it’s final state. The format is the same as
for the submit date.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">stat</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet Fixed Length String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The final status of the message.
For settings for this field see Table B-2.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">err</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C-Octet Fixed Length String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where appropriate this may hold a
Network specific error code or an SMSC error code for the attempted
delivery of the message. These errors are Network or SMSC specific and
are not included here.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">text</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Octet String</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The first 20 characters of the short message.</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table B-1: Delivery Receipt Short Message Text Format</p>
</div>
<div class="paragraph">
<p>Example Delivery Receipt message states:</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="34%">
<col width="33%">
<col width="33%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Message State</th>
<th class="tableblock halign-left valign-top">Final Message States</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELIVERED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELIVRD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is delivered to destination</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EXPIRED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EXPIRED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message validity period has expired.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELETED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELETED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message has been deleted.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNDELIVERABLE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNDELIV</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is undeliverable</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ACCEPTED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ACCEPTD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in accepted state (i.e.\xA0has been manually
read on behalf of the subscriber by customer service)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNKNOWN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNKNOWN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in invalid state</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">REJECTED</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REJECTD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message is in a rejected state</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>Table B-2: Delivery Receipt Short Message Text Format</p>
</div>`},C:{id:`C`,label:``,title:`Appendix C: SMPP and Year 2000 Conformance`,parent:null,children:[],html:`<div class="paragraph">
<p>SMPP adopts the definition of Year 2000 conformity, as specified by the
British Standards Institute. Further details on the British Standards
Institute definition of Year 2000 conformity are available at:-</p>
</div>
<div class="paragraph">
<p><a href="http://www.bsi.org.uk/disc/year2000/2000.html" class="bare">http://www.bsi.org.uk/disc/year2000/2000.html</a></p>
</div>
<div class="paragraph">
<p><strong>Year 2000 Rollover Date Guideline as applied to SMPP</strong></p>
</div>
<div class="paragraph">
<p>SMPP provides a two digit year field. Therefore, each SMPP entity must
define a Year 2000 rollover date for 2-digit dates. As the Year 2000
rollover date will be defined for a computer platform and all its
interfaces as a whole, a generic rollover date is not explicitly defined
for the SMPP protocol.</p>
</div>
<div class="paragraph">
<p>SMPP developers should make the rollover date configurable within their
implementations, to ensure compatibility with various SMSC platforms.</p>
</div>
<div class="paragraph">
<p>In the interest of maximising compatibility between SMPP products and
platforms, it is strongly recommended that the following default
guideline be adopted when implementing an SMPP interface:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The century rollover date shall be &#8216;xx38&#8217;</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Thus, dates ending in ranges:-</p>
</div>
<div class="ulist">
<ul>
<li>
<p>38 to 99 shall be interpreted as meaning years 1938 to 1999
respectively</p>
</li>
<li>
<p>00 to 37 shall be interpreted as meaning years 2000 to 2037
respectively.</p>
</li>
</ul>
</div>`}},l=`1,1.1,1.2,1.3,1.4,2,2.1,2.2,2.2.1,2.3,2.4,2.5,2.5.1,2.5.2,2.6,2.6.1,2.6.2,2.7,2.7.1,2.8,2.9,2.10,2.10.1,2.10.2,2.10.3,2.11,3,3.1,3.1.1,3.2,3.2.1,3.2.2,3.2.3,3.2.4,3.2.4.1,3.3,3.4,4,4.1,4.1.1,4.1.2,4.1.3,4.1.4,4.1.5,4.1.6,4.1.7,4.1.7.1,4.2,4.2.1,4.2.2,4.3,4.3.1,4.4,4.4.1,4.4.1.1,4.4.1.2,4.4.2,4.5,4.5.1,4.5.1.1,4.5.1.2,4.5.2,4.5.2.1,4.6,4.6.1,4.6.2,4.7,4.7.1,4.7.2,4.8,4.8.1,4.8.2,4.9,4.9.1,4.9.2,4.10,4.10.1,4.10.2,4.11,4.11.1,4.11.2,4.12,4.12.1,5,5.1,5.1.1,5.1.2,5.1.2.1,5.1.3,5.1.4,5.2,5.2.1,5.2.2,5.2.3,5.2.4,5.2.5,5.2.6,5.2.7,5.2.8,5.2.9,5.2.10,5.2.11,5.2.12,5.2.13,5.2.14,5.2.15,5.2.16,5.2.17,5.2.18,5.2.19,5.2.20,5.2.21,5.2.22,5.2.23,5.2.24,5.2.25,5.2.26,5.2.27,5.2.28,5.3,5.3.1,5.3.2,5.3.2.1,5.3.2.2,5.3.2.3,5.3.2.4,5.3.2.5,5.3.2.6,5.3.2.7,5.3.2.8,5.3.2.9,5.3.2.10,5.3.2.11,5.3.2.12,5.3.2.13,5.3.2.14,5.3.2.15,5.3.2.16,5.3.2.17,5.3.2.18,5.3.2.19,5.3.2.20,5.3.2.21,5.3.2.22,5.3.2.23,5.3.2.24,5.3.2.25,5.3.2.26,5.3.2.27,5.3.2.28,5.3.2.29,5.3.2.30,5.3.2.31,5.3.2.32,5.3.2.33,5.3.2.34,5.3.2.35,5.3.2.36,5.3.2.37,5.3.2.38,5.3.2.39,5.3.2.40,5.3.2.41,5.3.2.42,5.3.2.43,5.3.2.44,6,6.1,6.2,7,7.1,7.1.1,7.1.1.1,7.1.1.2,7.2,A,B,C`.split(`,`),u=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`A`,`B`,`C`],d=`<div class="sect1">
<h2 id="_short_message_peer_to_peer">Short Message Peer to Peer</h2>
<div class="sectionbody">
<div class="paragraph">
<p>Short Message Peer to Peer Protocol Specification v3.4 12-Oct-1999 Issue 1.2</p>
</div>
<div class="paragraph">
<p>© 1999 SMPP Developers Forum.</p>
</div>
</div>
</div>
<div class="sect1">
<h2 id="_copyright">COPYRIGHT</h2>
<div class="sectionbody">
<div class="paragraph">
<p>All rights reserved. This document or any part thereof may not, without the prior written consent of SMPP Developers Forum, be copied, reprinted or reproduced in any material form including, but without prejudice to the foregoing and not by way of exception photocopying, transcribing, transmitting or storing in any medium or translating into any language, in any form or by any means, including but not limited to, electronic, mechanical, xerographic, optical, magnetic, digital or other methodology.</p>
</div>
</div>
</div>
<div class="sect1">
<h2 id="_disclaimer">DISCLAIMER</h2>
<div class="sectionbody">
<div class="paragraph">
<p>WHILST THE GREATEST CARE HAS BEEN TAKEN TO ENSURE THE ACCURACY OF THE INFORMATION AND DATA CONTAINED HEREIN, SMPP DEVELOPERS FORUM DOES NOT WARRANT THE ACCURACY OR SUITABILITY OF SAME FOR ANY SPECIFIC USE. SMPP DEVELOPERS FORUM EXPRESSLY DISCLAIMS ALL AND ANY LIABILITY TO ANY PERSON, WHETHER A PURCHASER OR OTHERWISE, IN RESPECT OF ANY CONSEQUENCES OF ANYTHING DONE OR OMITTED TO BE DONE BY ANY SUCH PERSON IN PARTIAL OR TOTAL RELIANCE UPON THE WHOLE OR ANY PART OF THE CONTENTS OF THIS PUBLICATION OR ANY DERIVATIVE THEREOF.</p>
</div>
<div class="paragraph">
<p>THE INFORMATION CONTAINED HEREIN IS BELIEVED TO BE ACCURATE AND RELIABLE. HOWEVER, SMPP DEVELOPERS FORUM ACCEPTS NO RESPONSIBILITY FOR IT&#8217;S USE BY ANY MEANS OR IN ANY WAY WHATSOEVER. SMPP DEVELOPERS FORUM SHALL NOT BE LIABLE FOR ANY EXPENSES, COSTS OR DAMAGE THAT MAY RESULT FROM THE USE OF THE INFORMATION CONTAINED HOWSOEVER ARISING IN THIS DOCUMENT OR ANY DERIVATIVE THEREOF.</p>
</div>
<div class="paragraph">
<p>NOTE 1:THE INFORMATION CONTAINED IN THE WITHIN DOCUMENT AND ANY DERIVATIVE THEREOF IS SUBJECT TO CHANGE WITHOUT NOTICE.</p>
</div>
<div class="paragraph">
<p>NOTE 2:THE CORPORATE NAME OF SMPP DEVELOPERS FORUM IS NORTHGROVE LIMITED, COMPANY NUMBER 309113, REGISTERED OFFICE GARDNER HOUSE, WILTON PLACE, DUBLIN 2.</p>
</div>
</div>
</div>
<div class="sect1">
<h2 id="_errata">Errata</h2>
<div class="sectionbody">
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col width="33.3333%">
<col width="33.3333%">
<col width="33.3334%">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Erratum</th>
<th class="tableblock halign-left valign-top">Description of Correction to address Erratum</th>
<th class="tableblock halign-left valign-top">Change Request Reference</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">In the SMPP Protocol Specification v3.4. version 30-July-1999 Issue 1.1 section <a href="/utils/smpp-spec/4.1.5">4.1.5</a> “Bind_Transceiver” the interface_version field was inadvertently not included in the bind_transceiver PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The erratum was corrected in the SMPP Protocol Specification v3.4 version 12-Oct-1999 Issue 1.2 as follows: In section <a href="/utils/smpp-spec/4.1.5">4.1.5</a> “Bind_Transceiver” the interface_version field was added as a mandatory field to the bind_transceiver PDU.Since it is a mandatory field all implementations of the SMPP Protocol Specification v3.4 must include the interface_version field when using the bind_transceiver PDU.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SMPPV3.4-05Oct99-01</p></td>
</tr>
</tbody>
</table>
</div>
</div>`,f=o(),p=`/utils/`.replace(/\/$/,``),m=({label:e,title:t})=>e?`${e} ${t}`:t,h=e=>`${n}/${e}`,g=e=>{let t=[];for(let n=c[e];n;n=n.parent===null?void 0:c[n.parent])t.unshift(n);return t},_=(e,t=0)=>{let n=c[e];return[{section:n,depth:t},...n.children.flatMap(e=>_(e,t+1))]},v=({ids:e,current:t})=>f.jsx(`ul`,{children:e.map(e=>{let n=c[e],r=t!==void 0&&(t===e||t.startsWith(e+`.`));return f.jsxs(`li`,{children:[f.jsx(i,{to:h(e),className:t===e?`active`:void 0,children:m(n)}),r&&n.children.length>0&&f.jsx(v,{ids:n.children,current:t})]},e)})}),y=({ids:e})=>f.jsx(`ul`,{children:e.map(e=>f.jsxs(`li`,{children:[f.jsx(i,{to:h(e),children:m(c[e])}),c[e].children.length>0&&f.jsx(y,{ids:c[e].children})]},e))}),b=()=>{let{id:r}=e(),a=t(),o=s.useRef(null),b=r===void 0?void 0:c[r];s.useEffect(()=>{let e=document.title;return document.title=(b?m(b):`SMPP specification`)+` — SMPP 3.4`,o.current?.scrollIntoView(),()=>{document.title=e}},[r,b]);let x=e=>{let t=e.target.closest(`a`),n=t?.getAttribute(`href`);!t||!n||t.target===`_blank`||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||n.startsWith(p+`/smpp-spec/`)&&(e.preventDefault(),a(n.slice(p.length)))},S=b?l.indexOf(b.id):-1,C=b?_(b.id):[],w=S>0?c[l[S-1]]:void 0,T=b?c[l[S+C.length]]:void 0;return f.jsxs(`div`,{className:`row smpp-spec-page`,ref:o,children:[f.jsxs(`nav`,{className:`col-md-3 mb-3 smpp-spec-nav`,children:[f.jsx(`ul`,{children:f.jsx(`li`,{children:f.jsx(i,{to:n,className:r===void 0?`active`:void 0,children:`Содержание`})})}),f.jsx(v,{ids:u,current:r})]}),f.jsx(`div`,{className:`col-md-9 smpp-spec`,onClick:x,children:r===void 0?f.jsxs(f.Fragment,{children:[f.jsx(`h1`,{className:`h4`,children:`Спецификация SMPP 3.4`}),f.jsx(`p`,{className:`text-muted`,children:`Оригинальный текст Short Message Peer to Peer Protocol Specification v3.4 (Issue 1.2) без перевода.`}),f.jsx(`div`,{dangerouslySetInnerHTML:{__html:d}}),f.jsx(`h2`,{children:`Содержание`}),f.jsx(`div`,{className:`smpp-spec-contents`,children:f.jsx(y,{ids:u})})]}):b?f.jsxs(f.Fragment,{children:[f.jsxs(`ol`,{className:`breadcrumb small`,children:[f.jsx(`li`,{className:`breadcrumb-item`,children:f.jsx(i,{to:n,children:`SMPP 3.4`})}),g(b.id).slice(0,-1).map(e=>f.jsx(`li`,{className:`breadcrumb-item`,children:f.jsx(i,{to:h(e.id),children:m(e)})},e.id))]}),C.map(({section:e,depth:t})=>{let n=`h${Math.min(t+2,6)}`;return f.jsxs(`section`,{children:[f.jsx(n,{id:e.id,children:m(e)}),f.jsx(`div`,{dangerouslySetInnerHTML:{__html:e.html}})]},e.id)}),f.jsxs(`div`,{className:`d-flex justify-content-between mt-4`,children:[w?f.jsxs(i,{to:h(w.id),children:[`← `,m(w)]}):f.jsx(`span`,{}),T?f.jsxs(i,{to:h(T.id),children:[m(T),` →`]}):f.jsx(`span`,{})]})]}):f.jsxs(f.Fragment,{children:[f.jsx(`h1`,{className:`h4`,children:`Раздел не найден`}),f.jsxs(`p`,{children:[`В спецификации нет раздела «`,r,`». `,f.jsx(i,{to:n,children:`К содержанию`})]})]})})]})};export{b as default};