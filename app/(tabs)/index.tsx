import { SwipeHandler } from "@/components/SwipeHandler";
import { Colors } from "@/constants/theme";
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Define types based on the actual API response
interface EntryProcess {
  eta_fusion: Array<{
    duration: number;
    unit: string;
    on_event: string;
  }>;
  dev_options: {
    days_off: string[];
    only_b2b: boolean;
    only_b2c: boolean;
    b2e_enabled: boolean;
    [key: string]: any;
  };
}

interface Eta {
  t0: number;
  country: string;
  purpose: string;
  visa_eta: number;
  earliest_apply_on: number;
  service_type: string;
  apply_delay: number;
  display_eta: number;
}

interface HeroImage {
  dimensions: {
    width: number;
    height: number;
  };
  url: string;
}

interface CountryData {
  name: string;
  iso2_code: string;
  purpose: string;
  price: number;
  price_excluding_pwon: number;
  currency: string;
  visas_done_in_k: number;
  show_afc_sticker: boolean;
  entry_process: EntryProcess;
  service_type: string;
  supported: boolean;
  eta: Eta;
  category: string;
  hero_image: HeroImage;
  isPhoenix: boolean;
}

interface ApiResponse {
  data: CountryData[];
  [key: string]: any;
}

const Index: React.FC = () => {
  const [data, setData] = useState<CountryData[]>([]);
  const [allData, setAllData] = useState<CountryData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const itemsPerPage: number = 5;

  const [activeTab, setActiveTab] = useState<string>("Homes");

  const tabs = [
    {
      id: "Homes",
      icon: "home-outline",
      label: "Homes",
      library: "Ionicons" as const,
    },
    {
      id: "Experiences",
      icon: "airballoon-outline",
      label: "Experiences",
      library: "MaterialCommunityIcons" as const,
    },
    {
      id: "Services",
      icon: "room-service-outline",
      label: "Services",
      library: "MaterialCommunityIcons" as const,
    },
  ];

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await axios.get<ApiResponse>(
        "https://api.atlys.com/api/v3/countries?citizenship=IN&residence=IN&pincode=752115&isEnterprise=false"
      );

      const allCountries = response.data.countries || [];
      setAllData(allCountries);

      const initialData = allCountries.slice(0, itemsPerPage);
      setData(initialData);

      setHasMore(initialData.length < allCountries.length);
      setError(null);
    } catch (err) {
      setError("Failed to fetch data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Get different slices for each row
  const getPopularCountries = (): CountryData[] => {
    // First 5 countries for Popular
    return allData.slice(1, 5);
  };

  const getMostSearchedCountries = (): CountryData[] => {
    // Next 5 countries for Most Searched (index 5-9)
    return allData.slice(5, 10);
  };

  const getTopRatingCountries = (): CountryData[] => {
    // Next 5 countries for Top Rating (index 10-14)
    return allData.slice(10, 15);
  };

  const getRecommendedCountries = (): CountryData[] => {
    // Next 5 countries for Recommended (index 15-19)
    return allData.slice(15, 20);
  };

  // Function to calculate delivery date based on processing hours
  const calculateDeliveryDate = (processingHours: number): string => {
    const now = new Date();

    // Add processing hours to current date
    const deliveryDate = new Date(
      now.getTime() + processingHours * 60 * 60 * 1000
    );

    // Format the date as "Get on 22 Oct, 10:12 AM"
    const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });

    const formattedTime = deliveryDate
      .toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
      .toLowerCase();

    return `Get on ${formattedDate}, ${formattedTime}`;
  };

  const renderItem = ({ item }: { item: CountryData }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemHeader}>
        {item.hero_image && (
          <Image
            source={{ uri: item.hero_image.url }}
            style={styles.flagImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.headerText}>
          <View style={styles.countryNameContainer}>
            <Text style={styles.countryName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.priceText}>₹{item.price}</Text>
          </View>
          <Text style={styles.deliveryText}>
            {calculateDeliveryDate(item.visas_done_in_k)}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderHorizontalList = (title: string, data: CountryData[]) => (
    <View style={styles.listSection}>
      <Text style={styles.popularText}>
        {title} <AntDesign name="right" color="#000" size={12} />
      </Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.iso2_code}-${index}-${title}`}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        contentContainerStyle={styles.listContainer}
        snapToAlignment="start"
        decelerationRate="fast"
        style={styles.horizontalList}
      />
    </View>
  );

  const renderIcon = (tab: (typeof tabs)[0]) => {
    const iconSize = 24; // Consistent size for all icons
    const iconColor = "#000";

    switch (tab.library) {
      case "Ionicons":
        return (
          <Ionicons name={tab.icon as any} color={iconColor} size={iconSize} />
        );
      case "MaterialCommunityIcons":
        return (
          <MaterialCommunityIcons
            name={tab.icon as any}
            color={iconColor}
            size={iconSize}
          />
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <SwipeHandler currentTab="index">
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={18} style={styles.searchIcon} />
            <TextInput
              placeholder="Start your search"
              style={styles.searchBar}
            />
          </View>
          <View style={styles.tabContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={styles.tab}
              >
                {renderIcon(tab)}
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab.id && styles.activeTabText,
                  ]}
                >
                  {tab.label}
                </Text>
                {activeTab === tab.id && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
            <Text style={styles.loadingText}>Loading countries...</Text>
          </View>
        </SafeAreaView>
      </SwipeHandler>
    );
  }

  if (error) {
    return (
      <SwipeHandler currentTab="index">
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={18} style={styles.searchIcon} />
            <TextInput
              placeholder="Start your search"
              style={styles.searchBar}
            />
          </View>
          <View style={styles.tabContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={styles.tab}
              >
                {renderIcon(tab)}
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab.id && styles.activeTabText,
                  ]}
                >
                  {tab.label}
                </Text>
                {activeTab === tab.id && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <Text style={styles.retryText} onPress={fetchAllData}>
              Tap to retry
            </Text>
          </View>
        </SafeAreaView>
      </SwipeHandler>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} style={styles.searchIcon} />
        <TextInput placeholder="Start your search" style={styles.searchBar} />
      </View>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={styles.tab}
          >
            {renderIcon(tab)}
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
            {activeTab === tab.id && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {renderHorizontalList("Popular Country", getPopularCountries())}
        {renderHorizontalList(
          "Most Searched Country",
          getMostSearchedCountries()
        )}
        {renderHorizontalList("Top Rating Country", getTopRatingCountries())}
        {renderHorizontalList("Recommended for You", getRecommendedCountries())}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;

const CARD_WIDTH = 160;
const CARD_HEIGHT = 190;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    flex: 1,
  },
  tabIndicator: {
    marginTop: 4,
    height: 3,
    backgroundColor: "#000",
    width: "80%",
    borderRadius: 2,
  },
  tabText: {
    fontSize: 12,
    marginTop: 4,
    color: "#666",
  },
  activeTabText: {
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 20,
  },
  searchContainer: {
    position: "relative",
    justifyContent: "center",
    marginBottom: 12,
    paddingHorizontal: 24,
    marginTop: 14,
  },
  searchBar: {
    outlineWidth: 0,
    paddingTop: 16,
    paddingBottom: 16,
    borderRadius: 28,
    textAlign: "center",
    fontSize: 16,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 20,
  },
  searchIcon: {
    position: "absolute",
    left: 88,
    zIndex: 1,
  },
  listSection: {
    marginBottom: 12,
  },
  popularText: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    color: Colors.light.text,
  },
  horizontalList: {
    height: CARD_HEIGHT,
  },
  itemContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 12,
    width: CARD_WIDTH,
    height: CARD_HEIGHT - 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemHeader: {
    flex: 1,
  },
  headerText: {
    padding: 12,
    paddingTop: 8,
  },
  countryNameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  countryName: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 8,
  },
  deliveryText: {
    fontSize: 12,
    color: Colors.light.text,
    marginTop: 4,
  },
  flagImage: {
    width: CARD_WIDTH,
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  listContainer: {
    paddingBottom: 8,
  },
  loadingText: {
    marginLeft: 8,
    color: Colors.light.text,
  },
  errorText: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 8,
  },
  retryText: {
    color: Colors.light.text,
    fontSize: 16,
    textAlign: "center",
  },
});
