-- Curated global affiliate network and direct-program registry.
-- All entries start pending: this does not create publisher accounts or imply approval.
insert into partner_integrations (partner_name, network_name, status, integration_type)
values
('Awin','Awin Global','pending','manual'),
('impact.com','impact.com','pending','manual'),
('CJ','CJ Affiliate','pending','manual'),
('Rakuten Advertising','Rakuten Advertising','pending','manual'),
('PartnerStack','PartnerStack','pending','manual'),
('ClickBank','ClickBank','pending','manual'),
('Digistore24','Digistore24','pending','manual'),
('FlexOffers','FlexOffers','pending','manual'),
('eBay','eBay Partner Network','pending','manual'),
('Amazon','Amazon Associates','pending','manual'),
('Travelpayouts','Travelpayouts','pending','manual'),
('Booking.com','Booking.com Affiliate Partner Programme','pending','manual'),
('Agoda','Agoda Affiliate Programme','pending','manual'),
('Fiverr','Fiverr Affiliates','pending','manual'),
('Semrush','Semrush Affiliate Programme','pending','manual'),
('Hostinger','Hostinger Affiliate Programme','pending','manual'),
('Shopify','Shopify Affiliate Programme','pending','manual'),
('NordVPN','NordVPN Affiliate Programme','pending','manual'),
('Partnerize','Partnerize','pending','manual'),
('Skimlinks','Skimlinks','pending','manual'),
('Sovrn','Sovrn Commerce','pending','manual'),
('Webgains','Webgains','pending','manual'),
('Tradedoubler','Tradedoubler','pending','manual'),
('MaxBounty','MaxBounty','pending','manual')
on conflict do nothing;
