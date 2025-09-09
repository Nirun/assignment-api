const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Load campaigns from JSON file
const loadCampaigns = () => {
  try {
    const campaignsPath = path.join(__dirname, '../data/campaigns.json');
    const campaignsData = fs.readFileSync(campaignsPath, 'utf8');
    return JSON.parse(campaignsData);
  } catch (error) {
    console.error('Error loading campaigns:', error);
    return [];
  }
};

// Save campaigns to JSON file
const saveCampaigns = (campaigns) => {
  try {
    const campaignsPath = path.join(__dirname, '../data/campaigns.json');
    fs.writeFileSync(campaignsPath, JSON.stringify(campaigns, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving campaigns:', error);
    return false;
  }
};

/**
 * @swagger
 * /campaigns:
 *   post:
 *     summary: Create a new campaign
 *     tags: [Campaigns]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, slug, tags, customer_segment_id, active, start_date, end_date, campaign_content]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Campaign name
 *               slug:
 *                 type: string
 *                 description: Campaign slug
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Campaign tags
 *               customer_segment_id:
 *                 type: integer
 *                 description: Customer segment ID
 *               active:
 *                 type: boolean
 *                 description: Campaign active status
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: Campaign start date
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: Campaign end date
 *               campaign_content:
 *                 type: string
 *                 description: Campaign content/description
 *     responses:
 *       201:
 *         description: Campaign created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 campaign_id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 slug:
 *                   type: string
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 *                 customer_segment_id:
 *                   type: integer
 *                 active:
 *                   type: boolean
 *                 start_date:
 *                   type: string
 *                   format: date
 *                 end_date:
 *                   type: string
 *                   format: date
 *                 campaign_content:
 *                   type: string
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', authenticateToken, (req, res) => {
  const { name, slug, tags, customer_segment_id, active, start_date, end_date, campaign_content } = req.body;

  // Validate required fields
  if (!name || !slug || !tags || customer_segment_id === undefined || active === undefined || !start_date || !end_date || !campaign_content) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'All fields are required: name, slug, tags, customer_segment_id, active, start_date, end_date, campaign_content'
    });
  }

  const campaigns = loadCampaigns();
  
  // Generate new campaign ID
  const campaign_id = campaigns.length > 0 ? Math.max(...campaigns.map(c => c.campaign_id)) + 1 : 1;

  // Create new campaign
  const newCampaign = {
    campaign_id,
    name,
    slug,
    tags,
    customer_segment_id,
    active,
    start_date,
    end_date,
    campaign_content
  };

  campaigns.push(newCampaign);

  if (!saveCampaigns(campaigns)) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to save campaign'
    });
  }

  res.status(201).json(newCampaign);
});
/**
 * @swagger
 * /campaigns:
 *   get:
 *     summary: Get all campaigns
 *     tags: [Campaigns]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all campaigns
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   campaign_id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   slug:
 *                     type: string
 *                   tags:
 *                     type: array
 *                     items:
 *                       type: string
 *                   customer_segment_id:
 *                     type: integer
 *                   active:
 *                     type: boolean
 *                   start_date:
 *                     type: string
 *                     format: date
 *                   end_date:
 *                     type: string
 *                     format: date
 *                   campaign_content:
 *                     type: string
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', authenticateToken, (req, res) => {
  const campaigns = loadCampaigns();
  res.json(campaigns);
});
/**
 * @swagger
 * /campaigns/{slug}:
 *   get:
 *     summary: Get campaign by slug
 *     tags: [Campaigns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Campaign slug
 *     responses:
 *       200:
 *         description: Campaign found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 campaign_id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 slug:
 *                   type: string
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 *                 customer_segment_id:
 *                   type: integer
 *                 active:
 *                   type: boolean
 *                 start_date:
 *                   type: string
 *                   format: date
 *                 end_date:
 *                   type: string
 *                   format: date
 *                 campaign_content:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Campaign not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:slug', authenticateToken, (req, res) => {
  const campaignSlug = req.params.slug;
  const campaigns = loadCampaigns();
  const campaign = campaigns.find(c => c.slug === campaignSlug);

  if (!campaign) {
    return res.status(404).json({
      error: 'Campaign not found',
      message: `Campaign with slug '${campaignSlug}' not found`
    });
  }

  res.json(campaign);
});
/**
 * @swagger
 * /campaigns/{id}:
 *   delete:
 *     summary: Delete campaign by ID (Admin only)
 *     tags: [Campaigns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Campaign ID
 *     responses:
 *       200:
 *         description: Campaign deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Forbidden - Admin access required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Campaign not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', authenticateToken, requireAdmin, (req, res) => {
  const campaignId = parseInt(req.params.id);
  const campaigns = loadCampaigns();
  const campaignIndex = campaigns.findIndex(c => c.campaign_id === campaignId);

  if (campaignIndex === -1) {
    return res.status(404).json({
      error: 'Campaign not found',
      message: `Campaign with ID ${campaignId} not found`
    });
  }

  campaigns.splice(campaignIndex, 1);
  
  if (!saveCampaigns(campaigns)) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to delete campaign'
    });
  }

  res.json({
    message: `Campaign with ID ${campaignId} deleted successfully`
  });
});

/**
 * @swagger
 * /campaigns/{id}:
 *   put:
 *     summary: Update campaign by ID (Admin only)
 *     tags: [Campaigns]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Campaign ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               slug:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               customer_segment_id:
 *                 type: integer
 *               active:
 *                 type: boolean
 *               start_date:
 *                 type: string
 *                 format: date
 *               end_date:
 *                 type: string
 *                 format: date
 *               campaign_content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Campaign updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 campaign_id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 slug:
 *                   type: string
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 *                 customer_segment_id:
 *                   type: integer
 *                 active:
 *                   type: boolean
 *                 start_date:
 *                   type: string
 *                   format: date
 *                 end_date:
 *                   type: string
 *                   format: date
 *                 campaign_content:
 *                   type: string
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Forbidden - Admin access required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Campaign not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', authenticateToken, requireAdmin, (req, res) => {
  const campaignId = parseInt(req.params.id);
  const campaigns = loadCampaigns();
  const campaignIndex = campaigns.findIndex(c => c.campaign_id === campaignId);

  if (campaignIndex === -1) {
    return res.status(404).json({
      error: 'Campaign not found',
      message: `Campaign with ID ${campaignId} not found`
    });
  }

  const { name, slug, tags, customer_segment_id, active, start_date, end_date, campaign_content } = req.body;

  // Update campaign with provided fields
  if (name !== undefined) campaigns[campaignIndex].name = name;
  if (slug !== undefined) campaigns[campaignIndex].slug = slug;
  if (tags !== undefined) campaigns[campaignIndex].tags = tags;
  if (customer_segment_id !== undefined) campaigns[campaignIndex].customer_segment_id = customer_segment_id;
  if (active !== undefined) campaigns[campaignIndex].active = active;
  if (start_date !== undefined) campaigns[campaignIndex].start_date = start_date;
  if (end_date !== undefined) campaigns[campaignIndex].end_date = end_date;
  if (campaign_content !== undefined) campaigns[campaignIndex].campaign_content = campaign_content;

  if (!saveCampaigns(campaigns)) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to update campaign'
    });
  }

  res.json(campaigns[campaignIndex]);
});


module.exports = router;
