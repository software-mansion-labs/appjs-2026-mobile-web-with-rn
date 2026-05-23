import {View, Text, StyleSheet, Switch} from 'react-native';
import {Feather, FontAwesome5} from '@expo/vector-icons';
import {ReactNode, useState} from 'react';
import {Link, type Href} from 'expo-router';

export default function SettingsCard() {
  const [metricUnits, setMetricUnits] = useState(true);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Settings</Text>
      <SettingRow
        icon={
          <Feather
            name="user"
            size={20}
            color="#555"
          />
        }
        label="Edit Profile"
        href="/settings/account"
      />
      <SettingRow
        icon={
          <Feather
            name="bell"
            size={20}
            color="#555"
          />
        }
        label="Notifications"
        href="/settings/notifications"
      />
      <SettingRow
        icon={
          <FontAwesome5
            name="ruler"
            size={18}
            color="#555"
          />
        }
        label="Units"
        rightComponent={
          <Switch
            value={metricUnits}
            onValueChange={setMetricUnits}
          />
        }
      />
    </View>
  );
}

type SettingRowProps = {
  icon: ReactNode;
  label: string;
  rightComponent?: ReactNode;
  href?: Href;
};

function SettingRow({icon, label, rightComponent, href}: SettingRowProps) {
  const content = (
    <>
      <View style={styles.left}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </View>
      {rightComponent && <View>{rightComponent}</View>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        style={styles.row}
      >
        {content}
      </Link>
    );
  }
  return <View style={styles.row}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    width: '100%',
    maxWidth: 500,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    color: '#222',
  },
  row: {
    gap: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
  },
});
