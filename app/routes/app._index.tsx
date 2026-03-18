import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  List,
  Link,
  Banner,
  Icon,
} from "@shopify/polaris";
import { ExternalIcon } from "@shopify/polaris-icons";
import { TitleBar } from "@shopify/app-bridge-react";
import type { LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  return {
    shop: session.shop,
  };
};

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();
  const themeEditorUrl = `https://${shop}/admin/themes/current/editor?context=apps`;

  return (
    <Page>
      <TitleBar title="ZeCrumbs - Configuration" />
      <BlockStack gap="500">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img 
            src="/assets/logo.png" 
            alt="ZeCrumbs Logo" 
            style={{ width: '60px', height: '60px', borderRadius: '12px' }} 
          />
          <Text variant="headingLg" as="h1">ZeCrumbs</Text>
        </div>
        <Banner tone="info" title="Bienvenue dans ZeCrumbs !">
          <p>
            Votre application est prête à l'emploi. Le fil d'ariane se configure directement
            dans l'éditeur de thème de Shopify pour un rendu en temps réel.
          </p>
        </Banner>

        <Layout>
          <Layout.Section>
            <Card>
              <BlockStack gap="500">
                <BlockStack gap="200">
                  <Text as="h2" variant="headingMd">
                    🚀 Guide d'installation rapide
                  </Text>
                  <Text variant="bodyMd" as="p">
                    Suivez ces 3 étapes pour activer le fil d'ariane sur votre boutique :
                  </Text>
                </BlockStack>

                <BlockStack gap="400">
                  <List type="number">
                    <List.Item>
                      Cliquez sur le bouton <strong>"Ouvrir l'éditeur de thème"</strong> ci-dessous.
                    </List.Item>
                    <List.Item>
                      Dans l'onglet <strong>"App Embeds"</strong> (intégrations d'applications) sur la gauche, activez <strong>"ZeCrumbs (Global)"</strong>.
                    </List.Item>
                    <List.Item>
                      Personnalisez les couleurs, les marges et la visibilité, puis cliquez sur <strong>Enregistrer</strong>.
                    </List.Item>
                  </List>
                </BlockStack>

                <BlockStack gap="200">
                  <Link url={themeEditorUrl} target="_blank" external removeUnderline>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Text as="span" variant="bodyMd" fontWeight="bold">
                        Ouvrir l'éditeur de thème
                      </Text>
                      <Icon source={ExternalIcon} tone="info" />
                    </div>
                  </Link>
                </BlockStack>
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  🎨 Personnalisation visuelle
                </Text>
                <Text as="p" variant="bodyMd">
                  L'application vous permet de modifier :
                </Text>
                <List>
                  <List.Item>Les couleurs du texte, des liens et du survol.</List.Item>
                  <List.Item>Les marges supérieures et inférieures (padding).</List.Item>
                  <List.Item>La visibilité (Accueil, Collections, Titres de produits).</List.Item>
                  <List.Item>Le placement technique (sélecteur CSS).</List.Item>
                </List>
              </BlockStack>
            </Card>
          </Layout.Section>

          <Layout.Section variant="oneThird">
            <BlockStack gap="500">
              <Card>
                <BlockStack gap="200">
                  <Text as="h2" variant="headingMd">
                    💡 Astuce technique
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Si le fil d'ariane ne s'affiche pas au bon endroit, vérifiez le paramètre 
                    <strong> "Sélecteur CSS de la cible"</strong> dans l'éditeur. 
                    Utilisez <code>main</code> pour la plupart des thèmes, ou <code>.main-content</code> si nécessaire.
                  </Text>
                  <Text as="p" variant="bodyMd" tone="caution">
                    <strong>⚠️ Déjà un fil d'ariane ?</strong> Pour éviter les doublons, vous pouvez souvent désactiver le fil d'ariane natif dans les réglages de votre thème (onglet Sections &gt; Entête ou Produit).
                  </Text>
                </BlockStack>
              </Card>
              
              <Card>
                <BlockStack gap="200">
                  <Text as="h2" variant="headingMd">
                    Besoin d'aide ?
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Consultez notre documentation ou contactez le support technique Zento.
                  </Text>
                  <Link url="#" removeUnderline>Documentation complète</Link>
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
