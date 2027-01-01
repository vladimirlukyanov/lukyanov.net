# The TXT record already existed (SES SPF, created outside Terraform): adopt it instead of
# creating a second one. Does nothing once the record is in the state.
import {
  to = module.website-static-cloudfront-s3.aws_route53_record.txt["main"]
  id = "Z00057562TM5OS6CLMCVS_lukyanov.net_TXT"
}

module "website-static-cloudfront-s3" {
  # TODO: switch back to the Registry source once it lists 1.1.2:
  #   source  = "nulllogic/website-static-cloudfront-s3/aws"
  #   version = "~> 1.1"
  source = "git::https://github.com/nulllogic/terraform-aws-website-static-cloudfront-s3.git?ref=v1.1.2"

  zone_name = "lukyanov.net"

  sites = {
    # Keep the key "main": the module moves its 0.x resources here.
    main = {
      domain       = "lukyanov.net"
      www_redirect = true # www.lukyanov.net/* -> 301 -> lukyanov.net/*

      # All TXT values of the bare domain live in one DNS record, so keep every one of them here.
      txt_records = [
        "v=spf1 include:amazonses.com ~all", # SES SPF: outgoing mail depends on it
        var.google_site_verification,        # full "google-site-verification=…" value from .env
      ]

      s3 = {
        bucket = "lukyanov.net"
      }

      cloudfront = {
        price_class = "PriceClass_200"

        # Pages: 1 day at the edge, `make sync` invalidates /* after each deploy.
        default_cache_policy = "html"

        # Hashed Astro build files never change under the same name: 1 year.
        cache_rules = [
          { path_pattern = "/_astro/*", cache_policy = "astro-assets" },
        ]

        assets_cache = { path_patterns = [] } # replaced by cache_rules
      }

      headers = {
        content_security_policy = "frame-src youtube.com www.youtube.com www.youtube-nocookie.com; frame-ancestors 'none'; default-src 'none'; img-src * data:; media-src 'self'; script-src 'self' 'unsafe-inline' www.youtube.com www.youtube-nocookie.com; style-src 'self' 'unsafe-inline'; object-src 'none' ; manifest-src 'self'"
      }
    }

    # Shared CDN for static files: fonts, images, video and other large files.
    # Files are versioned (logo.3f2a.svg, /v2/...), so they are cached for a year.
    cdn = {
      domain = "cdn.lukyanov.net"

      s3 = {
        bucket = "cdn.lukyanov.net"
      }

      # Lets every hostname in `sites` load fonts/media cross-origin; new sites are added automatically.
      cors = {
        allow_module_sites = true
      }

      cloudfront = {
        price_class   = "PriceClass_200"
        index_rewrite = false # plain files, no /path -> /path/index.html

        cache = {
          min_ttl     = 0
          default_ttl = 31536000 # 1 year
          max_ttl     = 31536000
        }

        assets_cache = {
          path_patterns = [] # everything is long-lived already
        }

        custom_error_responses = [] # missing files: plain 403 instead of /404.html
      }

      headers = {
        # Locks down files opened directly (e.g. an SVG with scripts); doesn't affect embedding.
        content_security_policy = "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; sandbox"
        custom = {
          "Cross-Origin-Resource-Policy" = "cross-origin"
        }
      }
    }
  }

  providers = {
    aws.main         = aws.main
    aws.acm_provider = aws.acm_provider
  }

  tags = {
    Project     = "lukyanov.net"
    Environment = "dev"
    Terraform   = "true"
  }
}
