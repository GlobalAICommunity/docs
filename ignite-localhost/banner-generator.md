---
description: Make localized Ignite //localhost banners for Meetup, LinkedIn, X, Instagram, Facebook and your Global AI event page.
---

# Banner generator

Pick a banner, fill in your event details, check each format, then download one PNG or all formats in a ZIP. The banners follow the official Microsoft Ignite &#47;&#47;localhost social templates: an event cover, an announcement, a host or speaker photo card, and a thank-you post for after your event. Everything happens in your browser; photos and details are not uploaded.

<div class="landing-card logo-generator ignite-banner" id="make-your-banners" data-ignite-banner>
<div class="ignite-banner-layout">
<form class="event-banner-form ignite-banner-form">
<fieldset class="logo-generator-variants ignite-banner-templates"><legend>Banner</legend>
<label><input type="radio" name="template" value="event" checked> Event cover <small>City, date and venue</small></label>
<label><input type="radio" name="template" value="announcement"> Announcement <small>“Coming to your city”, with Register now</small></label>
<label><input type="radio" name="template" value="host"> Host photo <small>“Coming to your city”, with your photo</small></label>
<label><input type="radio" name="template" value="speaker"> Speaker <small>“Meet the speaker”, with their photo and session</small></label>
<label><input type="radio" name="template" value="thanks"> Thank you <small>After the event, with an optional group photo</small></label>
</fieldset>
<div class="event-banner-row" data-templates="speaker">
<label class="logo-generator-city"><span>Speaker name</span><input name="speaker" type="text" maxlength="50" autocomplete="off" placeholder="Speaker name"></label>
<label class="logo-generator-city"><span>Session title</span><input name="session" type="text" maxlength="90" autocomplete="off" placeholder="Session title"></label>
</div>
<label class="logo-generator-city" data-templates="host speaker thanks"><span data-photo-label>Photo</span><input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>
<fieldset class="logo-generator-variants" data-templates="host speaker thanks"><legend>Color</legend>
<label><input type="radio" name="accent" value="pink" checked> Pink</label>
<label><input type="radio" name="accent" value="blue"> Blue</label>
</fieldset>
<div class="event-banner-row">
<label class="logo-generator-city"><span>City</span><input name="city" type="text" maxlength="40" autocomplete="off" placeholder="Amsterdam" required></label>
<label class="logo-generator-city"><span>Country <small>(optional)</small></span><input name="country" type="text" maxlength="40" autocomplete="off" placeholder="Netherlands"></label>
</div>
<label class="logo-generator-city"><span>Date</span><input name="date" type="text" maxlength="40" autocomplete="off" placeholder="Thursday 21 January 2027" required></label>
<div class="event-banner-row ignite-banner-time" data-templates="event announcement host speaker">
<label class="logo-generator-city"><span>Start time <small>(optional)</small></span><input name="time" type="time"></label>
<label class="logo-generator-city"><span>Time zone <small>(optional)</small></span><input name="timezone" type="text" maxlength="12" autocomplete="off" placeholder="CET" list="ignite-banner-timezones"></label>
</div>
<datalist id="ignite-banner-timezones"><option value="ET"><option value="CT"><option value="MT"><option value="PT"><option value="GMT"><option value="WET"><option value="CET"><option value="EET"><option value="IST"><option value="SGT"><option value="JST"><option value="AEDT"><option value="NZDT"><option value="BRT"></datalist>
<fieldset class="logo-generator-variants" data-templates="event announcement host speaker"><legend>Clock</legend>
<label><input type="radio" name="clock" value="24" checked> 24-hour <small>18:00</small></label>
<label><input type="radio" name="clock" value="12"> 12-hour <small>6:00 PM</small></label>
</fieldset>
<label class="logo-generator-city" data-templates="event announcement"><span>Venue / location</span><input name="venue" type="text" maxlength="80" autocomplete="off" placeholder="Venue name, street" required></label>
<label class="ignite-banner-check"><input type="checkbox" name="hosted" checked> Show the Global AI Community logo <small>Turn off to show the Microsoft logo instead.</small></label>
<fieldset class="logo-generator-variants ignite-banner-formats"><legend>Format</legend>
<label><input type="radio" name="format" value="meetup-linkedin-x" data-width="1200" data-height="675" checked> Meetup, LinkedIn &amp; X post <small>1200 × 675</small></label>
<label><input type="radio" name="format" value="linkedin-event" data-width="1776" data-height="444"> LinkedIn event cover <small>1776 × 444</small></label>
<label><input type="radio" name="format" value="square" data-width="1080" data-height="1080"> Instagram &amp; LinkedIn square <small>1080 × 1080</small></label>
<label><input type="radio" name="format" value="instagram-portrait" data-width="1080" data-height="1350"> Instagram portrait <small>1080 × 1350</small></label>
<label><input type="radio" name="format" value="story" data-width="1080" data-height="1920"> Stories &amp; Reels <small>1080 × 1920</small></label>
<label><input type="radio" name="format" value="facebook-event" data-width="1920" data-height="1005"> Facebook event cover <small>1920 × 1005</small></label>
<label><input type="radio" name="format" value="global-ai-event" data-width="1200" data-height="1200"> Global AI event page <small>1200 × 1200</small></label>
</fieldset>
</form>
<div class="ignite-banner-output">
<div class="ignite-banner-stage"><canvas width="1200" height="675" role="img" aria-label="Ignite //localhost banner preview"></canvas></div>
<p class="logo-generator-status" role="status"></p>
<div class="logo-generator-actions">
<button type="button" class="button button-ink" data-download disabled>Download PNG</button>
<button type="button" class="button button-outline" data-download-all disabled>Download all formats (ZIP)</button>
</div>
</div>
</div>
<noscript><p>The banner generator needs JavaScript. Ask support@globalai.community if you need banners made for you.</p></noscript>
</div>

## Before you post

- Share your banners after your event is approved and your venue is confirmed.
- Use the same city, date, time and venue as your public Global AI Community event page.
- Put the event details and the link to your Global AI event page in the post text, too. Not everyone can see images, and links in images can't be clicked.
- Only use photos you have permission to share, and let speakers approve their banner before you post it.
- Don't redraw Microsoft logos or describe Microsoft as your sponsor. See [digital assets](./digital-assets.md) for announcement guidance.
