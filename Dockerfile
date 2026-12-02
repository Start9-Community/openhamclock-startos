FROM ghcr.io/accius/openhamclock:26.11.2

# OpenHamClock writes config.json next to its code in /app, which is not a
# volume; the symlink keeps it on the package volume (mounted at /data). The
# QRZ/HamQTH credential files are deleted on sign-out, which would remove a
# symlink and leave the file behind, so their paths are rewritten to /data.
RUN ln -s /data/config.json /app/config.json \
 && sed -i -e "s#path.join(ROOT_DIR, '.qrz-credentials')#'/data/.qrz-credentials'#" \
           -e "s#path.join(ROOT_DIR, '.hamqth-credentials')#'/data/.hamqth-credentials'#" \
           server/routes/callsign.js \
 && ! grep -q "ROOT_DIR, '.\(qrz\|hamqth\)-credentials'" server/routes/callsign.js \
 && grep -q "'/data/.qrz-credentials'" server/routes/callsign.js \
 && grep -q "'/data/.hamqth-credentials'" server/routes/callsign.js
