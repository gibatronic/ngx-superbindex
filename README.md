# ngx-superbindex

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/demo-dark.04d16517.svg">
  <img align="right" alt="Typing filters the directory listing, and enter opens the match" src="docs/demo-light.506b1f61.svg" width="376">
</picture>

Like [ngx-autoindex](http://nginx.org/en/docs/http/ngx_http_autoindex_module.html), but superb!

* Single, standalone file
* Automatic light-dark theme
* Colors by [base16](https://github.com/tinted-theming/home)
* Monospaced type
* Keyboard first: type to search, `enter` to open, `esc` to clear
* Easily override colors through parameters
* Works in every modern browser

<br clear="right">

## Requirements

[nginx](http://nginx.org/) with the [xslt](http://nginx.org/en/docs/http/ngx_http_xslt_module.html) module:

* Debian and Ubuntu
  ```bash
  sudo apt install nginx libnginx-mod-http-xslt-filter
  ```

* Alpine
  ```bash
  apk add nginx nginx-mod-http-xslt-filter
  ```

* Mac with [Homebrew](https://brew.sh/)
  ```bash
  brew tap denji/nginx
  brew install nginx-full --with-xslt
  ```

* Docker, the [official image](https://hub.docker.com/_/nginx) includes the module, except for the `slim` variants. Load it at the top of your `nginx.conf`:
  ```nginx
  load_module modules/ngx_http_xslt_filter_module.so;
  ```

## Usage

1. Download [`superbindex.xslt`](https://github.com/gibatronic/ngx-superbindex/releases/latest/download/superbindex.xslt) next to your `nginx.conf`, which is usually in `/etc/nginx`, or `$(brew --prefix)/etc/nginx` with Homebrew:
   ```bash
   sudo curl -fLo /etc/nginx/superbindex.xslt https://github.com/gibatronic/ngx-superbindex/releases/latest/download/superbindex.xslt
   ```

2. Add the following lines to your `nginx.conf` location, with the absolute path to the file:
   ```nginx
   location / {
       autoindex on;
       autoindex_format xml;

       xslt_stylesheet /etc/nginx/superbindex.xslt;
   }
   ```

3. Check the configuration and reload nginx with `sudo nginx -t && sudo nginx -s reload` and *voilà*!

If nginx complains about an `unknown directive "xslt_stylesheet"`, the xslt module is either not installed or not loaded, see the [requirements](#requirements).

## Color theme

A different color theme may be used by adding any of the following parameters to the same location:

```nginx
xslt_string_param color-base00 '#002635'; # background
xslt_string_param color-base07 '#fafaf8'; # files
xslt_string_param color-base0D '#5dd7b9'; # directories
xslt_string_param color-base0E '#9a70a4'; # highlight and hover
```

Browse other themes here: [base16 schemes](https://github.com/tinted-theming/schemes)
