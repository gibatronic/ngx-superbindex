# ngx-superbindex

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/demo-dark.04d16517.svg">
  <img align="right" alt="Typing filters the directory listing, and enter opens the match" src="docs/demo-light.506b1f61.svg" width="376">
</picture>

Like [ngx-autoindex](http://nginx.org/en/docs/http/ngx_http_autoindex_module.html), but superb!

* Single, standalone file
* Automatic light-dark theme
* Colors by [base16](http://chriskempson.com/projects/base16/)
* Monospaced type
* Keyboard first: type to search, `enter` to open, `esc` to clear
* Easily override colors through parameters
* Works in every modern browser and gracefully degrades in Internet Explorer and Safari

<br clear="right">

## Requirements

[nginx](http://nginx.org/) with the [xslt](http://nginx.org/en/docs/http/ngx_http_xslt_module.html) module. On Mac with [Homebrew](http://brew.sh/) it's as easy as:

```bash
brew tap denji/nginx
brew install nginx-full --with-xslt
```

## Usage

1. Download [`superbindex.xslt`](https://github.com/gibatronic/ngx-superbindex/releases/latest) into your root directory.

2. Add the following lines to your `nginx.conf` location:
   ```nginx
   location / {
       autoindex on;
       autoindex_format xml;

       xslt_stylesheet /path/to/root/directory/superbindex.xslt;
   }
   ```

3. Restart nginx with `nginx -s reload` and *voilà*!

## Color theme

A different color theme may be used by adding the following parameters:

```nginx
location / {
    xslt_string_param color-base00 '#002635';
    xslt_string_param color-base07 '#fafaf8';
    xslt_string_param color-base0D '#5dd7b9';
    xslt_string_param color-base0E '#9a70a4';
}
```

Browse other themes here: [base16 scheme repositories](https://github.com/chriskempson/base16#scheme-repositories)
