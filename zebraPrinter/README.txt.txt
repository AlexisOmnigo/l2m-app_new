Pour installer ZebraPrinter
---------------------------

Installer nodejs version 0.12.7

Installer Python 2.7.x

Installer Kit de développement Microsoft .NET Framework 2.0 SDK (x64)

Installer gyp:

	npm install gyp

Installer express:

	npm install express

Installer cors:

	npm install cors

Installer winston:

	npm install winston

Installer body-parser:

	npm install body-parser

Installer printer:

	npm install printer
	(ou utiliser printer.zip (64bits pour node 0.12.7))

Installer NSSM (http://nssm.cc/)

Installer ZebraPrinter en service avec nssm

Configuration Chrome :
---------------------------
Disable Google Chrome warning if security certificate is not trusted.

You can avoid the message for trusted sites by installing the certificate.
This can be done by clicking on the warning icon in the address bar, then click
Certificate Information -> Details Tab -> Export...
Save the certificate.

Use Chrome's Preferences -> Under The Hood -> Manage Certificates -> Import.
On the "Certificate Store" screen of the import, choose "Place all certificates 
in the following store" and browse for "Trusted Root Certification Authorities." 
Restart Chrome.