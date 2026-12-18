# Wildlands RPG Companion v0.1.0

Erste manuelle Spindle-Testextension für Lumiverse. Die Beispieldaten starten
an Day 18, damit du alle Ansichten ausprobieren kannst. Das ist kein bereits
laufender Spielstand aus deinem echten Rollenspiel.

## Schnelltest ohne Lumiverse

Öffne Wildlands_Preview.html in einem Browser (z. B. Chrome oder Safari).
Die Vorschau verwendet denselben UI- und Zustands-Code wie die Extension;
sie benötigt keinen Server, keinen API-Key und kein KI-Modell. Sie speichert
Änderungen in localStorage, sofern der Browser dies für lokale Dateien gestattet.
Auf iOS kann die Dateivorschau HTML ohne JavaScript anzeigen; dann am PC in
einem normalen Browser öffnen. Die Vorschau ist nicht mit Lumiverse verbunden.

## Installation in Lumiverse

Spindle installiert dokumentiert aus einem GitHub-Repository, nicht direkt
aus einer beliebigen ZIP-Datei. Deshalb enthält dieses Paket alles zum Anlegen
eines eigenen Git-Repositories, einschließlich der fertigen dist-Dateien.
Es wurde kein Repository veröffentlicht, keine Datei auf deinem Pi geändert.

1. ZIP entpacken. In GitHub ein eigenes Repository mit dem Namen
   wildlands-spindle anlegen. Verwende ein Repository, das von deinem Pi aus
   ohne zusätzliche Authentifizierung lesbar ist (z. B. ein öffentliches
   Repository, sofern du den Code veröffentlichen möchtest). Der Code enthält
   ausschließlich fiktive Beispieldaten, keine Schlüssel oder echten Chats.
2. Alle **Inhalte des entpackten Ordners** auf den Repository-Root hochladen,
   insbesondere spindle.json und dist/backend.js sowie dist/frontend.js.
   Das Repository darf nicht erst einen zusätzlichen Unterordner enthalten.
3. In spindle.json die beiden Platzhalter YOUR-USERNAME durch deinen
   GitHub-Benutzernamen ersetzen (oder die beiden URLs an dein Repository
   anpassen). Änderungen committen.
4. In Lumiverse → Extensions/Spindle → Install extension die HTTPS-URL
   deines Repositorys angeben. Falls erforderlich danach Enable aktivieren.
5. In einem Testchat den Viewport Drawer öffnen und Wildlands auswählen.
   Alternativ ist im Extras-Popover der Eingabeleiste die Aktion
   "Open Wildlands" registriert (abhängig von der Host-Version).

Die Extension fordert keine privilegierten Spindle-Berechtigungen an.
Sie verwendet die offiziell dokumentierten Drawer-, Backend-Messaging-,
User-Storage- und Chat-Variablen-APIs. Keine Installationsskripte ausführen.
Für ein Update: dist-Dateien und Manifest aktualisieren und die Extension
über Lumiverse aktualisieren. Nicht manuell interne Datenbanken bearbeiten.

Offizielle Dokumentation:
- https://docs.lumiverse.chat/getting-started/quick-start/
- https://docs.lumiverse.chat/frontend-api/ui-placement/
- https://docs.lumiverse.chat/backend-api/storage/
- https://docs.lumiverse.chat/backend-api/variables/

## Testablauf (am besten im neuen Testchat)

- World: +6 hours, +1 day; prüfen, ob Mitternacht korrekt umspringt. World state
  über Edit world state ändern. Jahreszeit und Wetter sind manuell editierbar,
  nicht automatisch simuliert.
- Packs: Rudel anlegen, Revier und Vorräte ändern. Die angezeigte Rangordnung
  zählt tatsächlich registrierte, lebende oder vermisste Wölfe.
- Wolves: neuen Wolf registrieren, Rang und Rudel ändern, als Missing,
  Exiled oder Deceased markieren. Tote Wölfe bleiben im Archivfilter sichtbar.
  Ein Rudel kann nicht zwei lebende Leader oder Deputies haben.
- Relations: gerichtete Beziehung (A → B), vier Werte von 0 bis 100,
  und Begründung ändern; die Gegenrichtung ist separat.
- Health: Wolf auswählen, Zustand ändern, Verletzung hinzufügen und später als
  Healed markieren. Geheilte Verletzungen bleiben erhalten.
- Gates: alle Bedingungen in Gate II abhaken, Gate III wird freigeschaltet.
  Haken in einem früheren Gate entfernen setzt nachfolgende Gates zurück.
- Journal: Ereignisse mit Text und aktuellem Storytag/Uhrzeit speichern.
- Settings: letzte Änderung rückgängig machen, Ansicht neu laden, Beispieldaten
  zurücksetzen. Regelmäßiges Undo ist manuell; max. 20 vorherige Zustände.
- Chat wechseln: sofern deine Lumiverse-Version ctx.composer.getState()
  unterstützt, ist pro Chat ein eigener Zustand verfügbar. Ohne diese API
  erscheint ausdrücklich der Demo-Scope.
- Nach Änderung Browser/App schließen und erneut öffnen; Speicherung am
  Server sollte den Stand erhalten. Der HTML-Previewtest nutzt hingegen
  lokalen Browserspeicher.

## Optionales Prompt-Makro (manuell; kein Abo/API-Key erforderlich)

In Settings → Sync chat macro schreiben; danach in einem passenden
Lumiverse-Promptblock folgenden Ausdruck ergänzen:

    {{getchatvar::wildlands_state}}

Es wird eine kompakte englische Zusammenfassung des aktuellen Stands
in die Chatvariable wildlands_state geschrieben. Die Variable muss nach
Änderungen erneut synchronisiert werden; sie wird absichtlich nicht
automatisch in alle Presets injiziert. Über Copy context kann die
Zusammenfassung auch manuell kopiert werden. Ohne Einfügen des Makros
erhält das Hauptmodell keine Tracker-Daten.

## Umfang und Grenzen

- In dieser Version sind Zeit, Beziehungen, Bedingungen, Gesundheit,
  Rangänderung etc. ausschließlich manuell. Kein Sidecar-LLM, kein
  automatisches Auslesen von Chatnachrichten, keine Automatismen bei Swipes.
- Undo ist ein manuelles Ein-Schritt-Rückgängig mit bis zu 20 Snapshots,
  kein Chat-Swipe-Rollback.
- Revierverwaltung ist eine editierbare Liste, keine grafische Karte.
- Figurenwissen und Spielerwissen werden noch nicht separat gespeichert.
  Die Location-Felder sind als „last known“ gedacht.
- Default-Gates bleiben fest konfiguriert; Umbenennen/Neuanlegen per UI folgt.
- Physische und soziale Daten sind bewusst Beispielwerte und keine
  Simulation echter Wolfsbiologie.
- UI auf Englisch passend zum geplanten RP.
- Die Entwicklung erfolgte nach der aktuellen öffentlichen Spindle-Doku.
  Das tatsächliche Installieren in deiner Lumiverse-Version auf dem Pi und
  der iOS-WebView-Test stehen noch aus.

## Reproduzierbare Tests

Node.js 18+ und Python 3, keine npm-Abhängigkeiten:

    npm test
    python3 build.py

9 automatisierte Node-Tests: Zeitüberlauf, Gate-Reihenfolge, Rangkonflikte,
gerichtete Beziehungen, Heilungsarchiv, Undo/Versionsprüfung, Sonderzeichen,
isolierte Speicherbereiche und Messaging, Drawer/Tabs über DOM-Mock.
Alle bestanden. Beide dist-Dateien wurden zusätzlich mit node --check geprüft.

tests/preview_test.py ist ein optionaler echter Browser-E2E-Test
(benötigt Python Playwright und Chromium). Der Chromium-Binary fehlte
in der Entwicklungsumgebung, daher wurde dieser Test **nicht erfolgreich
ausgeführt**. Dies ist eine Testversion, keine verifizierte Live-Installation.
