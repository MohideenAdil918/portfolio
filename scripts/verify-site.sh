#!/bin/bash
# One-shot verification: start dev server, capture all sections, compose grids.
cd /home/z/my-project

setsid nohup bun run dev >> dev.log 2>&1 < /dev/null &
SERVER_PID=$!

# wait for readiness
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 2 http://localhost:3000 2>/dev/null)
  [ "$code" = "200" ] && break
  sleep 1
done
echo "server ready: $code"

AB="agent-browser"
$AB set viewport 1440 900
$AB open http://localhost:3000
$AB wait --load networkidle
$AB wait 2500

shot() { $AB screenshot "$1" ; }

# desktop dark (default)
shot /tmp/v-hero.png
$AB eval "document.getElementById('work').scrollIntoView({behavior:'instant'})" && $AB wait 1800 && shot /tmp/v-work.png
$AB eval "document.getElementById('skills').scrollIntoView({behavior:'instant'})" && $AB wait 1600 && shot /tmp/v-skills.png
$AB eval "window.scrollBy(0, 400)" && $AB wait 1200 && shot /tmp/v-marquee.png
$AB eval "document.getElementById('voices').scrollIntoView({behavior:'instant'})" && $AB wait 1800 && shot /tmp/v-voices.png
$AB eval "document.getElementById('contact').scrollIntoView({behavior:'instant'})" && $AB wait 1500 && shot /tmp/v-contact.png
$AB eval "window.scrollTo(0, document.body.scrollHeight)" && $AB wait 1500 && shot /tmp/v-footer.png

# light theme via toggle click
$AB find aria "Toggle theme" click 2>/dev/null || $AB eval "document.querySelector('button[aria-label=\"Toggle theme\"]').click()"
$AB wait 900
$AB eval "window.scrollTo(0,0)" && $AB wait 1200 && shot /tmp/v-hero-light.png
$AB eval "document.getElementById('work').scrollIntoView({behavior:'instant'})" && $AB wait 1500 && shot /tmp/v-work-light.png

# mobile
$AB set viewport 375 812
$AB open http://localhost:3000
$AB wait --load networkidle
$AB wait 2200
shot /tmp/v-mob-hero.png
$AB eval "document.getElementById('work').scrollIntoView({behavior:'instant'})" && $AB wait 1600 && shot /tmp/v-mob-work.png
$AB eval "window.scrollTo(0, document.body.scrollHeight)" && $AB wait 1400 && shot /tmp/v-mob-footer.png

echo "--- page errors ---"
$AB errors
echo "--- console tail ---"
$AB console | tail -6

kill $SERVER_PID 2>/dev/null
wait $SERVER_PID 2>/dev/null
echo "done"
