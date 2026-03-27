import React, { useRef, useCallback } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Colors } from '../utils/colors';

interface SearchBarProps {
  onSearch: (text: string) => void;
  searchText: string;
  onSearchTextChange: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  searchText,
  onSearchTextChange,
}) => {
  const inputRef = useRef<TextInput>(null);
  const containerRef = useRef<View>(null);

  const handleFocus = useCallback(() => {
    containerRef.current?.setNativeProps({
      style: { borderColor: Colors.lightGold },
    });
  }, []);

  const handleBlur = useCallback(() => {
    containerRef.current?.setNativeProps({
      style: { borderColor: Colors.glassWhite },
    });
  }, []);

  const handleSearchPress = useCallback(() => {
    if (searchText.trim().length >= 2) {
      onSearch(searchText);
      inputRef.current?.blur();
    }
  }, [searchText, onSearch]);

  return (
    <View style={styles.container}>
      <View ref={containerRef} style={styles.searchInput}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Search cities..."
          placeholderTextColor={Colors.textTertiary}
          value={searchText}
          onChangeText={onSearchTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          returnKeyType="search"
          onSubmitEditing={handleSearchPress}
          selectionColor={Colors.lightGold}
          autoCorrect={false}
          autoCapitalize="none"
          underlineColorAndroid="transparent"
        />
        <TouchableOpacity
          onPress={handleSearchPress}
          disabled={searchText.trim().length < 2}
          style={[
            styles.searchButton,
            searchText.trim().length < 2 && styles.searchButtonDisabled,
          ]}
        >
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 16,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.darkBlack,
    borderRadius: 27,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: Colors.glassWhite,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.white,
    fontWeight: '500',
    padding: 0,
  },
  searchButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchButtonDisabled: {
    opacity: 0.5,
  },
  searchButtonText: {
    fontSize: 18,
  },
});

export { SearchBar };
export default SearchBar;
