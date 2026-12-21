# Databaza e projektuar Pawpals

Këta skedarë janë për projektimin dhe testimin e databazës MySQL. Aplikacioni aktual në GitHub Pages nuk lidhet ende me këtë databazë.

## Renditja e ekzekutimit

1. Hap phpMyAdmin dhe zgjidh skedën **Import**.
2. Importo `schema.sql` për të krijuar databazën `pawpals_db` dhe tabelat.
3. Zgjidh databazën `pawpals_db` dhe importo `seed.sql` për të futur 5 rreshta demonstrues në secilën tabelë.
4. Për testet negative, hape skedarin `invalid_inserts.sql` dhe ekzekuto secilën komandë veçmas. Të dy komandat pritet të japin gabim: njëra për FK që mungon dhe tjetra për shkelje të CHECK.

Kërkohet MySQL 8.0.16 ose më i ri që kufizimet `CHECK` të zbatohen. Përdor vetëm të dhëna fiktive.
